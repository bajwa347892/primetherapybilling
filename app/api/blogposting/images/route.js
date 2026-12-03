import { randomUUID } from "node:crypto";
import { getSupabaseAdmin } from "@/libs/supabaseAdmin";
import { isBlogAdmin, unauthorizedResponse } from "@/libs/blogAdminAuth";
import { getImageInfo } from "@/libs/imageInfo";

/* =========================================================
   INLINE BLOG IMAGES
   Stored in a public Supabase Storage bucket (never in /public).
   File names carry the pixel size, e.g. <uuid>-1200x800.webp,
   so the "choose uploaded image" list can reuse the dimensions.
   Removing an image from a post never deletes the file.
========================================================= */

const BUCKET = process.env.BLOG_IMAGES_BUCKET || "blog-images";
const FOLDER = "inline";

// Kept under the 4.5 MB request limit of common serverless hosts.
const MAX_BYTES = 4 * 1024 * 1024;
const MAX_PIXELS = 12000;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

let bucketReady;

/* Creates the bucket on first use if it doesn't exist yet. */
function ensureBucket() {
  bucketReady ??= (async () => {
    const { error } = await getSupabaseAdmin().storage.getBucket(BUCKET);

    if (!error) return;

    const { error: createError } = await getSupabaseAdmin().storage.createBucket(BUCKET, {
      public: true,
      fileSizeLimit: MAX_BYTES,
      allowedMimeTypes: ALLOWED_TYPES,
    });

    if (createError && !/already exists/i.test(createError.message)) {
      throw createError;
    }
  })().catch((error) => {
    bucketReady = undefined;
    throw error;
  });

  return bucketReady;
}

function toImage(name) {
  const path = `${FOLDER}/${name}`;
  const size = name.match(/-(\d+)x(\d+)\.\w+$/);

  return {
    name,
    src: getSupabaseAdmin().storage.from(BUCKET).getPublicUrl(path).data.publicUrl,
    width: size ? Number(size[1]) : null,
    height: size ? Number(size[2]) : null,
  };
}

function badRequest(message, status = 400) {
  return Response.json({ message }, { status });
}

/* Maps a Supabase Storage error to a safe UI message and logs the real cause
   (network code, HTTP status) without the key. */
function storageFailure(label, error) {
  const cause = error?.originalError?.cause || error?.cause || error?.originalError;
  const code = cause?.code || "";
  const status = Number(error?.status || error?.statusCode || error?.originalError?.status) || 0;
  let host = "";

  try {
    host = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).host;
  } catch {}

  console.error(`${label}:`, {
    bucket: BUCKET,
    host,
    name: error?.name,
    message: error?.message,
    status,
    cause: cause ? `${code} ${cause.message || cause}`.trim() : undefined,
  });

  if (["ENOTFOUND", "EAI_AGAIN", "ECONNREFUSED", "ECONNRESET", "ETIMEDOUT", "UND_ERR_CONNECT_TIMEOUT"].includes(code) || /fetch failed/i.test(error?.message || "")) {
    return badRequest("Image storage could not be reached. Check that the Supabase project is active and NEXT_PUBLIC_SUPABASE_URL is correct.", 503);
  }

  if (status === 401 || status === 403 || /jwt|signature|unauthorized|invalid.*key/i.test(error?.message || "")) {
    return badRequest("Image storage rejected the server credentials. Check SUPABASE_SERVICE_ROLE_KEY.", 502);
  }

  if (status === 404 || /bucket not found/i.test(error?.message || "")) {
    return badRequest(`Image storage bucket "${BUCKET}" was not found.`, 502);
  }

  if (status === 413 || /maximum allowed size|payload too large/i.test(error?.message || "")) {
    return badRequest("Image is larger than the storage limit. Please compress or resize it.", 413);
  }

  return badRequest("Image storage failed. Please retry.", 502);
}

/* =========================================================
   LIST UPLOADED IMAGES (newest first)
========================================================= */

export async function GET() {
  if (!(await isBlogAdmin())) return unauthorizedResponse();

  try {
    await ensureBucket();

    const { data, error } = await getSupabaseAdmin().storage.from(BUCKET).list(FOLDER, {
      limit: 200,
      sortBy: { column: "created_at", order: "desc" },
    });

    if (error) throw error;

    const images = (data || [])
      .filter((file) => file.id && /\.(jpe?g|png|webp)$/i.test(file.name))
      .map((file) => toImage(file.name));

    return Response.json({ images }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return storageFailure("BLOG IMAGE LIST ERROR", error);
  }
}

/* =========================================================
   UPLOAD ONE IMAGE (multipart field "file")
========================================================= */

export async function POST(request) {
  if (!(await isBlogAdmin())) return unauthorizedResponse();

  const declaredSize = Number(request.headers.get("content-length") || 0);

  if (declaredSize > MAX_BYTES + 64 * 1024) {
    return badRequest("Image is larger than 4 MB. Please compress or resize it.", 413);
  }

  let file;

  try {
    file = (await request.formData()).get("file");
  } catch {
    return badRequest("Upload could not be read. Please try again.");
  }

  if (!file || typeof file.arrayBuffer !== "function") {
    return badRequest("Choose an image file to upload.");
  }

  if (file.size > MAX_BYTES) {
    return badRequest("Image is larger than 4 MB. Please compress or resize it.", 413);
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  const info = getImageInfo(bytes);

  if (!info) {
    return badRequest("Only JPEG, PNG and WebP images are allowed.", 415);
  }

  if (info.width > MAX_PIXELS || info.height > MAX_PIXELS) {
    return badRequest(`Image dimensions must be ${MAX_PIXELS}px or smaller on each side.`);
  }

  const name = `${randomUUID()}-${info.width}x${info.height}.${info.extension}`;

  try {
    await ensureBucket();

    const { error } = await getSupabaseAdmin().storage
      .from(BUCKET)
      .upload(`${FOLDER}/${name}`, bytes, {
        contentType: info.type,
        cacheControl: "31536000",
        upsert: false,
      });

    if (error) throw error;

    return Response.json({ image: toImage(name) }, { status: 201 });
  } catch (error) {
    return storageFailure("BLOG IMAGE UPLOAD ERROR", error);
  }
}
