"use client";

import { useCallback, useEffect, useState } from "react";
import { findImageBlocks } from "@/libs/blog/blogImages";
import ContentEditor from "./ContentEditor";
import { htmlToMarkdown } from "./htmlToMarkdown";

const initialForm = {
  title: "",
  slug: "",
  category: "",
  author: "",
  authorImage: "",
  authorLinkedin: "",
  authorEmail: "",
  authorPhone: "",
  publishedDate: "",
  lastModifiedDate: "",
  featuredImage: "",
  featuredImageAlt: "",
  metaTitle: "",
  metaDescription: "",
  content: "",
};

function formFromBlog(blog) {
  return {
    title: blog.title || "",
    slug: blog.slug || "",
    category: blog.category || "",
    author: blog.author || "",
    authorImage: blog.authorImage || "",
    authorLinkedin: blog.authorLinkedin || "",
    authorEmail: blog.authorEmail || "",
    authorPhone: blog.authorPhone || "",
    publishedDate: String(blog.publishedDate || "").slice(0, 10),
    lastModifiedDate: String(blog.lastModifiedDate || "").slice(0, 10),
    featuredImage: blog.featuredImage || "",
    featuredImageAlt: blog.featuredImageAlt || "",
    metaTitle: blog.metaTitle || "",
    metaDescription: blog.metaDescription || "",
    // Posts saved by the old editor have HTML only (contentHtml): converted to Markdown for editing
    content: blog.content ?? htmlToMarkdown(blog.contentHtml || ""),
  };
}

/* A note shown when an older post (saved before this editor) is opened */
function legacyNotice(blog) {
  if (!blog || blog.content != null) return "";

  const hadImages = /<img/i.test(blog.contentHtml || "");

  return (
    "This post was written with the old editor, so its content was converted to Markdown for editing. " +
    "Check it with Preview before saving." +
    (hadImages ? " Images inside the old content are not carried over: add them again with Insert Image." : "")
  );
}

const buttonBase = `
  inline-flex
  min-h-[48px]
  items-center
  justify-center
  rounded-[10px]
  px-[28px]
  py-[13px]
 
  text-[16px]
  font-semibold
  transition-colors
  duration-300
  focus-visible:outline
  focus-visible:outline-2
  focus-visible:outline-offset-2
  focus-visible:outline-[#591e60]
  disabled:cursor-not-allowed
  disabled:opacity-60
`;

const primaryButton = `${buttonBase} bg-[#d95959] text-white hover:bg-white hover:text-[#d95959]`;
const secondaryButton = `${buttonBase} border border-[#591e60]/30 bg-white text-[#591e60] hover:border-[#591e60]`;

/* =========================================================
   PAGE: SIGN-IN GATE, THEN EDITOR
========================================================= */

export default function BlogPostingPage() {
  const [session, setSession] = useState({ status: "checking", configured: true });

  useEffect(() => {
    fetch("/api/blogposting/session", { cache: "no-store" })
      .then((response) => response.json())
      .then((data) =>
        setSession({
          status: data.authenticated ? "signed-in" : "signed-out",
          configured: data.configured,
        })
      )
      .catch(() => setSession({ status: "signed-out", configured: true }));
  }, []);

  const signOut = useCallback(async (expired = false) => {
    if (!expired) {
      await fetch("/api/blogposting/session", { method: "DELETE" }).catch(() => {});
    }

    setSession((current) => ({ ...current, status: "signed-out", expired }));
  }, []);

  return (
    <div className="min-h-screen bg-[#f8f4f9] pt-[136px]">
      <div className="mx-auto w-full max-w-[1100px] px-5 py-[40px] sm:py-[50px] lg:py-[70px]">
        {/* ================================================= */}
        {/* HEADING */}
        {/* ================================================= */}

        <div className="mb-[32px]">
          <p className="m-0 font-heading text-[14px] font-semibold leading-[1.1] tracking-[0.08em] text-[#d95959] sm:text-[16px]">
            Admin
          </p>

          <h1 className="m-0 mt-[7px] font-heading text-[32px] font-extrabold leading-[1.1] tracking-[-0.02em] text-[#591e60] sm:text-[40px] lg:text-[48px]">
            Publish Blog
          </h1>

          <p className="m-0 mt-[10px] text-[16px] leading-[1.5] text-[#4D4648]">
            Fill in your blog details, then save a draft or publish.
          </p>
        </div>

        {session.status === "checking" && (
          <p className="m-0 text-[16px] text-[#4D4648]" role="status">
            Checking access…
          </p>
        )}

        {session.status === "signed-out" && (
          <SignInForm
            configured={session.configured}
            expired={session.expired}
            onSignedIn={() => setSession((current) => ({ ...current, status: "signed-in", expired: false }))}
          />
        )}

        {session.status === "signed-in" && <BlogEditor onSignOut={signOut} />}
      </div>
    </div>
  );
}

/* =========================================================
   SIGN IN
========================================================= */

function SignInForm({ configured, expired, onSignedIn }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/blogposting/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) throw new Error(data.message || "Unable to sign in.");

      onSignedIn();
    } catch (signInError) {
      setError(signInError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-[460px] rounded-[24px] bg-white p-[22px] shadow-[0_5px_18px_rgba(35,31,32,0.10)] sm:p-[32px]"
    >
      {expired && (
        <p className="m-0 mb-[16px] text-[15px] text-[#A62828]" role="alert">
          Your session expired. Sign in again; your unsaved changes were not kept.
        </p>
      )}

      {!configured && (
        <p className="m-0 mb-[16px] rounded-[12px] bg-[#FFF0F0] px-[14px] py-[12px] text-[15px] text-[#A62828]" role="alert">
          Blog admin is not configured. Set BLOG_ADMIN_PASSWORD in the server environment.
        </p>
      )}

      <label
        htmlFor="admin-password"
        className="mb-[7px] block font-heading text-[15px] font-bold leading-[1.2] text-[#591e60]"
      >
        Admin password
      </label>

      <input
        id="admin-password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        required
        className="w-full rounded-[12px] border border-[#e5dbe7] bg-white px-[14px] py-[12px] text-[16px] text-[#231F20] outline-none transition-colors focus:border-[#591e60]"
      />

      {error && (
        <p className="m-0 mt-[12px] text-[15px] text-[#A62828]" role="alert">
          {error}
        </p>
      )}

      <button type="submit" disabled={loading || !configured} className={`${primaryButton} mt-[20px]`}>
        {loading ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}

/* =========================================================
   EDITOR
========================================================= */

function BlogEditor({ onSignOut }) {
  const [form, setForm] = useState(initialForm);
  const [savedForm, setSavedForm] = useState(initialForm);
  const [editing, setEditing] = useState(null); // { id, status } of the open post
  const [posts, setPosts] = useState([]);
  const [saving, setSaving] = useState("");
  const [contentImageBusy, setImageBusy] = useState(false);
  const [authorImageBusy, setAuthorImageBusy] = useState(false);
  const imageBusy = contentImageBusy || authorImageBusy;
  const [message, setMessage] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const isDirty = JSON.stringify(form) !== JSON.stringify(savedForm);

  /* =========================================================
     LOAD POSTS (drafts included)
  ========================================================= */

  const loadPosts = useCallback(() => {
    return fetch("/api/blogposting?scope=admin", { cache: "no-store" })
      .then(async (response) => {
        if (response.status === 401) return onSignOut(true);

        const data = await response.json();

        if (!response.ok) throw new Error(data.message || "Unable to load posts.");

        setPosts(data.blogs || []);
      })
      .catch((loadError) => setError(loadError.message));
  }, [onSignOut]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  /* =========================================================
     CREATE SLUG
  ========================================================= */

  const createSlug = (value) => {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  };

  /* =========================================================
     HANDLE INPUT
  ========================================================= */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => {
      const updated = {
        ...current,
        [name]: value,
      };

      /* AUTO CREATE SLUG FROM TITLE */

      if (name === "title" && !current.slug) {
        updated.slug = createSlug(value);
      }

      return updated;
    });
  };

  const handleContentChange = useCallback((content) => {
    setForm((current) => ({ ...current, content }));
  }, []);

  /* =========================================================
     OPEN AN EXISTING POST / START A NEW ONE
  ========================================================= */

  const openPost = (id) => {
    if (isDirty && !window.confirm("Discard your unsaved changes?")) return;

    const blog = posts.find((post) => String(post.id) === id);
    const next = blog ? formFromBlog(blog) : initialForm;

    setForm(next);
    setSavedForm(next);
    setEditing(blog ? { id: blog.id, status: blog.status, updatedAt: blog.updatedAt } : null);
    setMessage(null);
    setError("");
    setNotice(legacyNotice(blog));
  };

  /* =========================================================
     SAVE DRAFT / PUBLISH / UPDATE
  ========================================================= */

  const handleSubmit = async (event) => {
    event.preventDefault();

    const status = event.nativeEvent.submitter?.value === "draft" ? "draft" : "published";

    setMessage(null);
    setError("");

    if (imageBusy) {
      return setError("An image is still uploading. Wait for it to finish before saving.");
    }

    if (!form.title.trim()) {
      return setError("A title is required.");
    }

    const imageProblems = findImageBlocks(form.content)
      .map((block, index) =>
        !block.image
          ? `Image ${index + 1} is broken.`
          : !block.image.decorative && !block.image.alt
            ? `Image ${index + 1} needs alt text.`
            : ""
      )
      .filter(Boolean);

    if (imageProblems.length) {
      return setError(`${imageProblems.join(" ")} Fix it under "Images in this article".`);
    }

    setSaving(status);

    try {
      const response = await fetch("/api/blogposting", {
        method: editing ? "PUT" : "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          ...form,
          id: editing?.id,
          // Version the form loaded; the server refuses to overwrite newer changes.
          loadedUpdatedAt: editing?.updatedAt,
          status,
        }),
      });

      if (response.status === 401) return onSignOut(true);

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message ||
            (response.status === 413
              ? "This post is too large to send. Remove some content or images and try again."
              : `Unable to save blog (${response.status}). Your changes are still in the form.`)
        );
      }

      const saved = formFromBlog(data.blog);

      setForm(saved);
      setSavedForm(saved);
      setEditing({ id: data.blog.id, status: data.blog.status, updatedAt: data.blog.updatedAt });
      setNotice("");
      setMessage({
        text: data.message,
        href: data.blog.status === "published" ? `/blog/${data.blog.slug}` : "",
      });

      loadPosts();
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setSaving("");
    }
  };

  const busy = Boolean(saving) || imageBusy;
  const isPublished = editing?.status === "published";

  return (
    <>
      {/* ================================================= */}
      {/* POST PICKER */}
      {/* ================================================= */}

      <div className="mb-[20px] flex flex-wrap items-end gap-[12px]">
        <div className="min-w-[240px] flex-1">
          <label
            htmlFor="post-picker"
            className="mb-[7px] block font-heading text-[15px] font-bold leading-[1.2] text-[#591e60]"
          >
            Post
          </label>
          <select
            id="post-picker"
            value={editing ? String(editing.id) : ""}
            onChange={(event) => openPost(event.target.value)}
            className="w-full rounded-[12px] border border-[#e5dbe7] bg-white px-[14px] py-[12px] text-[16px] text-[#231F20] outline-none focus:border-[#591e60]"
          >
            <option value="">New post</option>
            {posts.map((post) => (
              <option key={post.id} value={String(post.id)}>
                {post.status === "draft" ? "[Draft] " : ""}
                {post.title}
              </option>
            ))}
          </select>
        </div>

        <button type="button" className={secondaryButton} onClick={() => onSignOut()}>
          Sign out
        </button>
      </div>

      {/* ================================================= */}
      {/* FORM */}
      {/* ================================================= */}

      <form
        onSubmit={handleSubmit}
        className="
          rounded-[24px]
          bg-white
          p-[22px]
          shadow-[0_5px_18px_rgba(35,31,32,0.10)]

          sm:p-[32px]
          lg:p-[38px]
        "
      >
        {notice && (
          <p className="m-0 mb-[20px] rounded-[12px] bg-[#FFF4E8] px-[16px] py-[13px] text-[15px] text-[#9A4A0E]" role="status">
            {notice}
          </p>
        )}

        {editing && (
          <p className="m-0 mb-[20px] text-[15px] text-[#4D4648]">
            Editing{" "}
            <span
              className={`rounded-[6px] px-[8px] py-[2px] text-[13px] font-semibold ${
                isPublished ? "bg-[#E8F6EE] text-[#25613D]" : "bg-[#FFF4E8] text-[#9A4A0E]"
              }`}
            >
              {isPublished ? "Published" : "Draft"}
            </span>
            {isDirty && <span className="ml-[8px] text-[#8a7a8e]">Unsaved changes</span>}
          </p>
        )}

        {/* ================================================= */}
        {/* BASIC INFORMATION */}
        {/* ================================================= */}

        <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2">
          <Field
            label="Blog Title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter blog title"
            required
          />

          <Field
            label="URL Slug"
            name="slug"
            value={form.slug}
            onChange={handleChange}
            placeholder="therapy-billing-guide"
            required
          />

          <Field
            label="Category"
            name="category"
            value={form.category}
            onChange={handleChange}
            placeholder="Therapy Billing"
            required
          />

          <Field
            label="Author"
            name="author"
            value={form.author}
            onChange={handleChange}
            placeholder="Prime Therapy Billing"
          />
        </div>

        {/* ================================================= */}
        {/* AUTHOR BOX (photo + LinkedIn, shown in "About the author") */}
        {/* ================================================= */}

        <div className="mt-[22px] grid grid-cols-1 gap-[22px] md:grid-cols-2">
          <AuthorImageField
            value={form.authorImage}
            onChange={(authorImage) => setForm((current) => ({ ...current, authorImage }))}
            onBusyChange={setAuthorImageBusy}
          />

          <div>
            <Field
              label="Author LinkedIn Profile URL"
              name="authorLinkedin"
              value={form.authorLinkedin}
              onChange={handleChange}
              placeholder="https://www.linkedin.com/in/author-name/"
            />

            <p className="m-0 mt-[7px] text-[13px] leading-[1.4] text-[#8a7a8e]">
              Optional. Shown as a LinkedIn button in the author box.
            </p>
          </div>

          <div>
            <Field
              label="Author Email"
              name="authorEmail"
              value={form.authorEmail}
              onChange={handleChange}
              placeholder="author@primetherapybilling.com"
            />

            <p className="m-0 mt-[7px] text-[13px] leading-[1.4] text-[#8a7a8e]">
              Optional. Shown in the author box; clicking it opens an email.
            </p>
          </div>

          <div>
            <Field
              label="Author Phone"
              name="authorPhone"
              value={form.authorPhone}
              onChange={handleChange}
              placeholder="+1 (346) 555-0123"
            />

            <p className="m-0 mt-[7px] text-[13px] leading-[1.4] text-[#8a7a8e]">
              Optional. Shown in the author box; tapping it calls on mobile.
            </p>
          </div>
        </div>

        {/* ================================================= */}
        {/* DATES */}
        {/* ================================================= */}

        <div className="mt-[22px] grid grid-cols-1 gap-[22px] md:grid-cols-2">
          <DateField
            label="Published Date"
            name="publishedDate"
            value={form.publishedDate}
            onChange={handleChange}
          />

          <DateField
            label="Last Modified Date"
            name="lastModifiedDate"
            value={form.lastModifiedDate}
            onChange={handleChange}
          />
        </div>

        {/* ================================================= */}
        {/* FEATURED IMAGE (separate from inline content images) */}
        {/* ================================================= */}

        <div className="mt-[22px]">
          <Field
            label="Featured Image Path"
            name="featuredImage"
            value={form.featuredImage}
            onChange={handleChange}
            placeholder="/images/blog/therapy-billing.jpg"
          />

          <p className="m-0 mt-[7px] text-[13px] leading-[1.4] text-[#8a7a8e]">
            Example: /images/blog/therapy-billing.jpg
          </p>
        </div>

        <div className="mt-[22px]">
          <Field
            label="Featured Image Alt Text"
            name="featuredImageAlt"
            value={form.featuredImageAlt}
            onChange={handleChange}
            placeholder="Describe what the featured image shows"
          />

          <p className="m-0 mt-[7px] text-[13px] leading-[1.4] text-[#8a7a8e]">
            Read by screen readers and search engines. Leave empty to use the blog title.
          </p>
        </div>

        {/* ================================================= */}
        {/* SEO */}
        {/* ================================================= */}

        <div className="mt-[22px] grid grid-cols-1 gap-[22px] md:grid-cols-2">
          <Field
            label="Meta Title"
            name="metaTitle"
            value={form.metaTitle}
            onChange={handleChange}
            placeholder="Enter SEO meta title"
          />

          <Field
            label="Meta Description"
            name="metaDescription"
            value={form.metaDescription}
            onChange={handleChange}
            placeholder="Enter SEO meta description"
          />
        </div>

        {/* ================================================= */}
        {/* BLOG CONTENT */}
        {/* ================================================= */}

        <div className="mt-[22px]">
          <ContentEditor
            value={form.content}
            onChange={handleContentChange}
            onBusyChange={setImageBusy}
            required
          />
        </div>

        {/* ================================================= */}
        {/* SUCCESS */}
        {/* ================================================= */}

        {message && (
          <div className="mt-[22px] rounded-[12px] bg-[#E8F6EE] px-[16px] py-[13px] text-[15px] font-medium text-[#25613D]" role="status">
            {message.text}{" "}
            {message.href && (
              <a href={message.href} target="_blank" rel="noreferrer" className="font-semibold underline">
                View {message.href}
              </a>
            )}
          </div>
        )}

        {/* ================================================= */}
        {/* ERROR */}
        {/* ================================================= */}

        {error && (
          <div className="mt-[22px] rounded-[12px] bg-[#FFF0F0] px-[16px] py-[13px] text-[15px] font-medium text-[#A62828]" role="alert">
            {error}
          </div>
        )}

        {/* ================================================= */}
        {/* BUTTONS */}
        {/* ================================================= */}

        <div className="mt-[28px] flex flex-wrap gap-[12px]">
          <button
            type="submit"
            value="published"
            disabled={busy}
            className={primaryButton}
          >
            {saving === "published"
              ? "Saving..."
              : isPublished
                ? "Update Blog"
                : "Publish Blog"}
          </button>

          {/* Drafts skip the browser's required-field checks. */}
          <button
            type="submit"
            value="draft"
            formNoValidate
            disabled={busy}
            className={secondaryButton}
          >
            {saving === "draft"
              ? "Saving..."
              : isPublished
                ? "Unpublish to Draft"
                : "Save Draft"}
          </button>

          {imageBusy && (
            <span className="self-center text-[14px] text-[#8a7a8e]" role="status">
              Waiting for image upload…
            </span>
          )}
        </div>
      </form>
    </>
  );
}

/* =========================================================
   NORMAL INPUT
========================================================= */

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  required = false,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-[7px] block font-heading text-[15px] font-bold leading-[1.2] text-[#591e60]"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="
          w-full
          rounded-[12px]
          border
          border-[#e5dbe7]
          bg-white
          px-[14px]
          py-[12px]
         
          text-[16px]
          text-[#231F20]
          outline-none
          transition-colors

          placeholder:text-[#a99aac]

          focus:border-[#591e60]
        "
      />

      {/* ================================================= */}
      {/* LIVE CHARACTER COUNT */}
      {/* ================================================= */}

      <div className="mt-[6px] flex items-center justify-end">
        <span className="text-[12px] font-medium leading-none text-[#8a7a8e]">
          {value.length}{" "}
          {value.length === 1
            ? "character"
            : "characters"}
        </span>
      </div>
    </div>
  );
}

/* =========================================================
   AUTHOR IMAGE
   Upload (same storage as inline images) or paste a path/URL.
========================================================= */

function AuthorImageField({ value, onChange, onBusyChange }) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [lastFile, setLastFile] = useState(null);

  useEffect(() => {
    onBusyChange(uploading);
  }, [uploading, onBusyChange]);

  useEffect(() => () => onBusyChange(false), [onBusyChange]);

  async function upload(file) {
    if (!file || uploading) return;

    setError("");

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      return setError("Only JPEG, PNG and WebP images are allowed.");
    }

    if (file.size > 4 * 1024 * 1024) {
      return setError("Image is larger than 4 MB. Please compress or resize it.");
    }

    setLastFile(file);
    setUploading(true);

    try {
      const body = new FormData();
      body.append("file", file);

      const response = await fetch("/api/blogposting/images", { method: "POST", body });
      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.image?.src) {
        throw new Error(
          data.message ||
            (response.status === 401
              ? "Your admin session expired. Sign in again, then retry."
              : `Upload failed (${response.status}).`)
        );
      }

      onChange(data.image.src);
      setLastFile(null);
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <label
        htmlFor="authorImage"
        className="mb-[7px] block font-heading text-[15px] font-bold leading-[1.2] text-[#591e60]"
      >
        Author Image
      </label>

      <div className="flex items-center gap-[12px]">
        <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center overflow-hidden rounded-full border-[3px] border-[#f1e6f3] bg-[#fbf6fa]">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={value} alt="" className="h-full w-full object-cover" />
          ) : (
            <span aria-hidden="true" className="text-[11px] text-[#a99aac]">None</span>
          )}
        </span>

        <input
          id="authorImage"
          name="authorImage"
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="/authors/author-name.webp"
          className="min-w-0 flex-1 rounded-[12px] border border-[#e5dbe7] bg-white px-[14px] py-[12px] text-[16px] text-[#231F20] outline-none transition-colors placeholder:text-[#a99aac] focus:border-[#591e60]"
        />
      </div>

      <div className="mt-[8px] flex flex-wrap items-center gap-[8px]">
        <label
          className={`inline-flex min-h-[38px] cursor-pointer items-center rounded-[10px] border border-[#591e60]/30 bg-white px-[14px] text-[14px] font-semibold text-[#591e60] transition-colors hover:border-[#591e60] focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#591e60] ${
            uploading ? "pointer-events-none opacity-50" : ""
          }`}
        >
          {uploading ? "Uploading…" : "Upload image"}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            disabled={uploading}
            onChange={(event) => {
              upload(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
        </label>

        {value && !uploading && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="inline-flex min-h-[38px] items-center rounded-[10px] px-[10px] text-[14px] font-semibold text-[#A62828] hover:underline"
          >
            Remove
          </button>
        )}
      </div>

      {error && (
        <p role="alert" className="m-0 mt-[8px] flex flex-wrap items-center gap-[8px] text-[13px] text-[#A62828]">
          {error}
          {lastFile && (
            <button type="button" onClick={() => upload(lastFile)} className="font-semibold underline">
              Retry upload
            </button>
          )}
        </p>
      )}

      <p className="m-0 mt-[7px] text-[13px] leading-[1.4] text-[#8a7a8e]">
        Optional. Square photo, at least 208×208px. Shown in the author box.
      </p>
    </div>
  );
}

/* =========================================================
   DATE INPUT
========================================================= */

function DateField({
  label,
  name,
  value,
  onChange,
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-[7px] block font-heading text-[15px] font-bold leading-[1.2] text-[#591e60]"
      >
        {label}
      </label>

      <div className="flex w-full min-w-0 rounded-[12px] border border-[#e5dbe7] bg-white px-[14px] py-[12px] focus-within:border-[#591e60]">
        <input
          id={name}
          name={name}
          type="date"
          value={value}
          onChange={onChange}
          className="
            block
            w-full
            min-w-0
            border-0
            bg-transparent
            p-0
           
            text-[16px]
            text-[#231F20]
            outline-none
          "
        />
      </div>
    </div>
  );
}
