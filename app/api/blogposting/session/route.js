import {
  checkBlogAdminPassword,
  endBlogAdminSession,
  isBlogAdmin,
  isBlogAdminConfigured,
  startBlogAdminSession,
} from "@/libs/blogAdminAuth";

/* =========================================================
   BLOG ADMIN SESSION
   GET: am I signed in?  POST: sign in.  DELETE: sign out.
========================================================= */

export async function GET() {
  return Response.json(
    {
      configured: isBlogAdminConfigured(),
      authenticated: await isBlogAdmin(),
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}

export async function POST(request) {
  if (!isBlogAdminConfigured()) {
    return Response.json(
      { message: "Blog admin is not configured. Set BLOG_ADMIN_PASSWORD on the server." },
      { status: 503 }
    );
  }

  const { password } = await request.json().catch(() => ({}));

  if (!checkBlogAdminPassword(password)) {
    // Slow down password guessing.
    await new Promise((resolve) => setTimeout(resolve, 800));

    return Response.json({ message: "Incorrect password." }, { status: 401 });
  }

  await startBlogAdminSession();

  return Response.json({ authenticated: true });
}

export async function DELETE() {
  await endBlogAdminSession();

  return Response.json({ authenticated: false });
}
