import { randomUUID } from "node:crypto";
import { getSupabaseAdmin } from "@/libs/supabaseAdmin";
import { isBlogAdmin, unauthorizedResponse } from "@/libs/blogAdminAuth";

/* =========================================================
   BLOG PDF UPLOADS
   PDFs are often larger than Vercel's ~4.5 MB request limit, so
   this route doesn't receive the file. A signed-in admin asks it
   for a one-time signed upload URL, and the browser sends the PDF
   straight to the public Supabase Storage bucket below.
   Removing a PDF from a post never deletes the file.
========================================================= */

const BUCKET = process.env.BLOG_FILES_BUCKET || "blog-files";
const FOLDER = "pdfs";
const MAX_BYTES = 25 * 1024 * 1024;

let bucketReady;

/* Creates the bucket on first use if it doesn't exist yet. */
function ensureBucket() {
  bucketReady ??= (async () => {
    const { error } = await getSupabaseAdmin().storage.getBucket(BUCKET);

    if (!error) return;

    const { error: createError } = await getSupabaseAdmin().storage.createBucket(BUCKET, {
      public: true,
      fileSizeLimit: MAX_BYTES,
      allowedMimeTypes: ["application/pdf"],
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

function fileSlug(name) {
  return (
    String(name || "")
      .replace(/\.pdf$/i, "")
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "document"
  );
}

export async function POST(request) {
  if (!(await isBlogAdmin())) return unauthorizedResponse();

  let body;

  try {
    body = await request.json();
  } catch {
    return Response.json({ message: "Upload request could not be read." }, { status: 400 });
  }

  const size = Number(body?.size);

  if (body?.type !== "application/pdf" || !/\.pdf$/i.test(String(body?.name || ""))) {
    return Response.json({ message: "Only PDF files can be uploaded here." }, { status: 415 });
  }

  if (!Number.isFinite(size) || size <= 0) {
    return Response.json({ message: "This PDF looks empty." }, { status: 400 });
  }

  if (size > MAX_BYTES) {
    return Response.json({ message: "PDF is larger than 25 MB. Please compress it and try again." }, { status: 413 });
  }

  const path = `${FOLDER}/${randomUUID().slice(0, 8)}-${fileSlug(body.name)}.pdf`;

  try {
    await ensureBucket();

    const { data, error } = await getSupabaseAdmin().storage.from(BUCKET).createSignedUploadUrl(path);

    if (error) throw error;

    return Response.json({
      uploadUrl: data.signedUrl,
      src: getSupabaseAdmin().storage.from(BUCKET).getPublicUrl(path).data.publicUrl,
    });
  } catch (error) {
    console.error("BLOG PDF UPLOAD URL ERROR:", {
      bucket: BUCKET,
      name: error?.name,
      message: error?.message,
      status: error?.status || error?.statusCode,
    });

    return Response.json(
      { message: `PDF storage isn't ready. Check that the "${BUCKET}" bucket exists in Supabase, then retry.` },
      { status: 502 }
    );
  }
}
