-- Blog admin fields: drafts, author details, dates and the editor's Markdown.
-- Every column is optional or has a default, so existing posts are unchanged and stay published.
-- IF NOT EXISTS makes it safe to run more than once (the author, date and status columns
-- may already exist in the database).
ALTER TABLE "Blog" ADD COLUMN IF NOT EXISTS "authorImage" TEXT;
ALTER TABLE "Blog" ADD COLUMN IF NOT EXISTS "authorLinkedin" TEXT;
ALTER TABLE "Blog" ADD COLUMN IF NOT EXISTS "authorEmail" TEXT;
ALTER TABLE "Blog" ADD COLUMN IF NOT EXISTS "authorPhone" TEXT;
ALTER TABLE "Blog" ADD COLUMN IF NOT EXISTS "authorBio" TEXT;
ALTER TABLE "Blog" ADD COLUMN IF NOT EXISTS "publishedAt" TIMESTAMP(3);
ALTER TABLE "Blog" ADD COLUMN IF NOT EXISTS "lastModifiedAt" TIMESTAMP(3);
ALTER TABLE "Blog" ADD COLUMN IF NOT EXISTS "status" TEXT NOT NULL DEFAULT 'published';
ALTER TABLE "Blog" ADD COLUMN IF NOT EXISTS "contentMarkdown" TEXT;
ALTER TABLE "Blog" ADD COLUMN IF NOT EXISTS "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
