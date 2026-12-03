import { revalidatePath } from "next/cache";
import prisma from "@/libs/prisma";
import { isBlogAdmin, unauthorizedResponse } from "@/libs/blogAdminAuth";
import { sanitizeContentImages, stripImageBlocks } from "@/libs/blog/blogImages";
import { sanitizeContentPdfs } from "@/libs/blog/blogPdfs";
import { markdownToHtml } from "@/libs/blog/blogMarkdown";

/* =========================================================
   BLOG ADMIN API (signed-in admin only, see libs/blogAdminAuth.js)
   GET: every post, drafts included.  POST: new post.  PUT: update (body.id).
   Posts are stored in the Prisma Blog table: `content` is the HTML the article
   page shows, `contentMarkdown` is what the editor edits.
========================================================= */

const DEFAULT_AUTHOR = "Prime Therapy Billing";

function createSlug(value = "") {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function errorResponse(message, status) {
  return Response.json({ message }, { status });
}

const day = (date) => (date ? new Date(date).toISOString().slice(0, 10) : "");

/* Row -> the shape the admin form uses */
function mapBlog(row) {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    status: row.status === "draft" ? "draft" : "published",
    category: row.category || "",
    author: row.author || "",
    authorImage: row.authorImage || "",
    authorLinkedin: row.authorLinkedin || "",
    authorEmail: row.authorEmail || "",
    authorPhone: row.authorPhone || "",
    publishedDate: day(row.publishedAt || row.createdAt),
    lastModifiedDate: day(row.lastModifiedAt),
    featuredImage: row.featuredImg || "",
    featuredImageAlt: row.imgAlt || "",
    metaTitle: row.metaTitle || "",
    metaDescription: row.metaDescription || "",
    // Posts saved by the old editor have HTML only; the form converts it to Markdown
    content: row.contentMarkdown ?? null,
    contentHtml: row.contentMarkdown == null ? row.content || "" : "",
    updatedAt: row.updatedAt ? new Date(row.updatedAt).toISOString() : null,
  };
}

/* Maps a Prisma/Postgres error to a safe UI message and logs the technical details */
function saveFailure(label, error) {
  const code = error?.code || "";

  console.error(`${label}:`, { code, message: error?.message?.slice(0, 500), meta: error?.meta });

  if (code === "P2022" || /column .* does not exist/i.test(error?.message || "")) {
    return errorResponse(
      "The database is missing a column this form needs. Apply prisma/migrations/20261204120000_blog_admin_fields, then save again.",
      500
    );
  }

  if (code === "P2002") return errorResponse("A blog with this URL slug already exists.", 409);
  if (code === "P2025") return errorResponse("This blog no longer exists.", 404);
  if (code === "P1001" || code === "P1002" || code === "P1017") {
    return errorResponse("The database could not be reached. Check that the Supabase project is active.", 503);
  }

  return errorResponse("Something went wrong while saving the blog. Your changes are still in the form; try again.", 500);
}

/* =========================================================
   GET ALL POSTS (drafts included)
========================================================= */

export async function GET() {
  if (!(await isBlogAdmin())) return unauthorizedResponse();

  try {
    const rows = await prisma.blog.findMany({ orderBy: { createdAt: "desc" } });

    return Response.json(
      { blogs: rows.map(mapBlog) },
      { headers: { "Cache-Control": "no-store, no-cache, must-revalidate" } }
    );
  } catch (error) {
    console.error("BLOG ADMIN LIST ERROR:", error?.code, error?.message?.slice(0, 300));

    return Response.json({ message: "Unable to load blogs.", blogs: [] }, { status: 500 });
  }
}

/* =========================================================
   BUILD THE ROW FROM THE FORM
   Returns { error, status? } or { data, slug }.
========================================================= */

function toDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(value || ""))) return null;

  const date = new Date(`${value}T00:00:00.000Z`);

  return Number.isNaN(date.getTime()) ? null : date;
}

async function buildBlogData(body, existingId = null) {
  const { title, slug, category, author, featuredImage, metaTitle, metaDescription, content } = body;
  const status = body.status === "draft" ? "draft" : "published";

  /* VALIDATION: drafts only need a title */

  if (!title?.trim()) return { error: "A title is required." };

  if (status === "published" && (!category?.trim() || !content?.trim())) {
    return { error: "Title, category and blog content are required." };
  }

  /* INLINE IMAGES AND PDFS: whitelist fields, require alt text / a title */

  const { content: imageCleanContent, errors: imageErrors } = sanitizeContentImages(content || "");

  if (imageErrors.length) return { error: imageErrors.join(" ") };

  const { content: cleanContent, errors: pdfErrors } = sanitizeContentPdfs(imageCleanContent);

  if (pdfErrors.length) return { error: pdfErrors.join(" ") };

  /* AUTHOR DETAILS */

  const authorImage = String(body.authorImage || "").trim();
  const authorLinkedin = String(body.authorLinkedin || "").trim();
  const authorEmail = String(body.authorEmail || "").trim();
  const authorPhone = String(body.authorPhone || "").trim();

  if (authorImage && !/^(https:\/\/|\/(?!\/))\S+$/i.test(authorImage)) {
    return { error: "Author image must be an https:// URL or a site path such as /authors/name.webp." };
  }

  if (authorLinkedin && !/^https:\/\/([a-z]{2,3}\.)?linkedin\.com\/\S+$/i.test(authorLinkedin)) {
    return { error: "Author LinkedIn URL must start with https://www.linkedin.com/" };
  }

  if (authorEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authorEmail)) {
    return { error: "Author email doesn't look like a valid email address." };
  }

  if (authorPhone && (!/^\+?[\d\s().-]+$/.test(authorPhone) || authorPhone.replace(/\D/g, "").length < 7)) {
    return { error: "Author phone may only contain digits, spaces, +, -, ( and )." };
  }

  /* SLUG (unique, case-insensitive like the article page's lookup) */

  const finalSlug = createSlug(slug || title);

  if (!finalSlug) return { error: "Please enter a valid slug." };

  const duplicate = await prisma.blog.findFirst({
    where: {
      slug: { equals: finalSlug, mode: "insensitive" },
      ...(existingId ? { NOT: { id: existingId } } : {}),
    },
    select: { id: true },
  });

  if (duplicate) return { error: "A blog with this URL slug already exists.", status: 409 };

  /* DATES */

  const publishedDate = toDate(body.publishedDate) || toDate(new Date().toISOString().slice(0, 10));
  const lastModifiedDate = toDate(body.lastModifiedDate) || publishedDate;

  /* META DESCRIPTION FALLBACK (image and PDF blocks excluded) */

  const plainContent = stripImageBlocks(cleanContent)
    .replace(/[#*_>`[\]]/g, "")
    .trim()
    .replace(/\s+/g, " ");
  const automaticMetaDescription = plainContent.length > 160 ? `${plainContent.slice(0, 157)}...` : plainContent;

  const markdown = cleanContent.trim();

  return {
    slug: finalSlug,
    data: {
      title: title.trim(),
      slug: finalSlug,
      status,
      category: category?.trim() || "",
      author: author?.trim() || DEFAULT_AUTHOR,
      authorImage: authorImage || null,
      authorLinkedin: authorLinkedin || null,
      authorEmail: authorEmail || null,
      authorPhone: authorPhone || null,
      publishedAt: publishedDate,
      lastModifiedAt: lastModifiedDate,
      featuredImg: featuredImage?.trim() || null,
      imgAlt: String(body.featuredImageAlt || "").trim().slice(0, 300) || null,
      metaTitle: metaTitle?.trim() || title.trim(),
      metaDescription: metaDescription?.trim() || automaticMetaDescription,
      contentMarkdown: markdown,
      content: markdownToHtml(markdown),
    },
  };
}

function revalidateBlog(...slugs) {
  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");

  for (const slug of new Set(slugs.filter(Boolean))) {
    revalidatePath(`/blog/${slug}`);
  }
}

/* =========================================================
   POST: NEW BLOG (draft or published)
========================================================= */

export async function POST(request) {
  if (!(await isBlogAdmin())) return unauthorizedResponse();

  try {
    const body = await request.json();
    const result = await buildBlogData(body);

    if (result.error) return errorResponse(result.error, result.status || 400);

    const row = await prisma.blog.create({ data: result.data });

    revalidateBlog(result.slug);

    return Response.json(
      {
        message: row.status === "draft" ? "Draft saved." : "Blog published successfully.",
        blog: mapBlog(row),
      },
      { status: 201 }
    );
  } catch (error) {
    return saveFailure("BLOG PUBLISH ERROR", error);
  }
}

/* =========================================================
   PUT: UPDATE EXISTING BLOG (body.id)
========================================================= */

export async function PUT(request) {
  if (!(await isBlogAdmin())) return unauthorizedResponse();

  try {
    const body = await request.json();

    if (!body.id) return errorResponse("Missing blog id.", 400);

    const existing = await prisma.blog.findUnique({ where: { id: String(body.id) } });

    if (!existing) return errorResponse("This blog no longer exists.", 404);

    // Stale form: the post changed after this form loaded it (another tab, or another person).
    // Saving would wipe those changes.
    if (
      body.loadedUpdatedAt &&
      existing.updatedAt &&
      new Date(body.loadedUpdatedAt).getTime() !== new Date(existing.updatedAt).getTime()
    ) {
      return errorResponse(
        "This post was changed after you opened it. Reload the page and open it again before saving, so the newer changes aren't overwritten.",
        409
      );
    }

    const result = await buildBlogData(body, existing.id);

    if (result.error) return errorResponse(result.error, result.status || 400);

    const row = await prisma.blog.update({ where: { id: existing.id }, data: result.data });

    revalidateBlog(existing.slug, result.slug);

    return Response.json({
      message:
        row.status === "draft"
          ? "Draft saved."
          : existing.status === "draft"
            ? "Blog published successfully."
            : "Blog updated successfully.",
      blog: mapBlog(row),
    });
  } catch (error) {
    return saveFailure("BLOG UPDATE ERROR", error);
  }
}
