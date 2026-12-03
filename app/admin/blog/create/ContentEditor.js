"use client";

import { useRef, useState } from "react";
import { markdownToHtml } from "@/libs/blog/blogMarkdown";
import {
  findImageBlocks,
  insertImageBlock,
  replaceImageBlock,
  stripImageBlocks,
} from "@/libs/blog/blogImages";
import { insertPdfBlock } from "@/libs/blog/blogPdfs";
import ImageDialog from "./ImageDialog";
import { hasRichStructure, htmlToMarkdown } from "./htmlToMarkdown";

/* =========================================================
   BLOG CONTENT EDITOR
   Markdown textarea (the format existing posts use) plus:
   - Insert Image at the cursor, between paragraphs
   - a list of the article's images to edit, replace or remove
   - a live preview rendered by the same component as the article
========================================================= */

const toolButton =
  "inline-flex min-h-[40px] items-center justify-center gap-[6px] rounded-[10px] border border-[#591e60]/30 bg-white px-[14px] text-[15px] font-semibold text-[#591e60] transition-colors hover:border-[#591e60] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#591e60] disabled:cursor-not-allowed disabled:opacity-50";

function snippetBefore(content, start) {
  const text = stripImageBlocks(content.slice(0, start)).replace(/[#*_>`\[\]]/g, "").trim();
  const last = text.split(/\n\s*\n/).pop()?.replace(/\s+/g, " ").trim() || "";

  if (!last) return "At the start of the article";

  return `After “${last.length > 60 ? `…${last.slice(-60)}` : last}”`;
}

export default function ContentEditor({ value, onChange, onBusyChange, required }) {
  const textareaRef = useRef(null);
  const cursorRef = useRef(0);

  // null | { mode: "insert" } | { mode: "edit", index, image }
  const [dialog, setDialog] = useState(null);
  const [view, setView] = useState("write");
  // null | { start, end, text, url, error }
  const [link, setLink] = useState(null);
  // null | { cursor, file, title, progress, uploading, error }
  const [pdf, setPdf] = useState(null);
  const pdfXhrRef = useRef(null);

  function openPdf() {
    setView("write");
    setLink(null);
    setPdf({
      cursor: textareaRef.current?.selectionStart ?? value.length,
      file: null,
      title: "",
      progress: 0,
      uploading: false,
      error: "",
    });
  }

  function closePdf() {
    pdfXhrRef.current?.abort();
    pdfXhrRef.current = null;
    onBusyChange?.(false);
    setPdf(null);
  }

  function choosePdf(file) {
    if (!file) return;

    if (file.type !== "application/pdf" && !/\.pdf$/i.test(file.name)) {
      return setPdf((current) => ({ ...current, file: null, error: "Choose a PDF file." }));
    }

    if (file.size > 25 * 1024 * 1024) {
      return setPdf((current) => ({ ...current, file: null, error: "PDF is larger than 25 MB. Please compress it and try again." }));
    }

    setPdf((current) => ({
      ...current,
      file,
      error: "",
      title: current.title || file.name.replace(/\.pdf$/i, "").replace(/[-_]+/g, " ").trim(),
    }));
  }

  async function uploadPdf() {
    if (!pdf?.file || pdf.uploading) return;

    const title = pdf.title.trim();

    if (!title) return setPdf({ ...pdf, error: "Enter a title readers will see on the PDF card." });

    setPdf({ ...pdf, uploading: true, progress: 0, error: "" });
    onBusyChange?.(true);

    try {
      // 1. Ask the server (admin only) for a one-time upload URL.
      const response = await fetch("/api/blogposting/files", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: pdf.file.name, size: pdf.file.size, type: "application/pdf" }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.uploadUrl) {
        throw new Error(
          data.message ||
            (response.status === 401 ? "Your admin session expired. Sign in again, then retry." : `Upload failed (${response.status}).`)
        );
      }

      // 2. Send the file straight to Supabase Storage, with progress.
      await new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        pdfXhrRef.current = xhr;
        xhr.open("PUT", data.uploadUrl);
        xhr.setRequestHeader("Content-Type", "application/pdf");
        xhr.setRequestHeader("x-upsert", "false");
        xhr.upload.onprogress = (event) => {
          if (event.lengthComputable) {
            setPdf((current) => current && { ...current, progress: event.loaded / event.total });
          }
        };
        xhr.onload = () =>
          xhr.status >= 200 && xhr.status < 300
            ? resolve()
            : reject(new Error(`PDF storage rejected the file (${xhr.status}). Please retry.`));
        xhr.onerror = () => reject(new Error("Network error while uploading the PDF."));
        xhr.onabort = () => reject(new Error("Upload cancelled."));
        xhr.send(pdf.file);
      });

      const result = insertPdfBlock(value, pdf.cursor, { src: data.src, title, size: pdf.file.size });

      onChange(result.content);
      onBusyChange?.(false);
      pdfXhrRef.current = null;
      setPdf(null);
      placeCaret(result.caret);
    } catch (error) {
      pdfXhrRef.current = null;
      onBusyChange?.(false);
      setPdf((current) => current && { ...current, uploading: false, progress: 0, error: error.message });
    }
  }

  const images = findImageBlocks(value);

  function openLink() {
    const textarea = textareaRef.current;
    const start = textarea?.selectionStart ?? value.length;
    const end = textarea?.selectionEnd ?? start;

    setView("write");
    if (!pdf?.uploading) setPdf(null);
    setLink({ start, end, text: value.slice(start, end).trim(), url: "", error: "" });
  }

  function insertLink() {
    const text = link.text.trim();
    let url = link.url.trim();

    if (/^www\./i.test(url)) url = `https://${url}`;
    if (/^[^\s@/]+@[^\s@]+\.[^\s@]+$/.test(url)) url = `mailto:${url}`;

    if (!text) return setLink({ ...link, error: "Enter the text readers will click." });

    if (!/^(https?:\/\/\S+|mailto:\S+|tel:[+\d]+|\/\S*|#\S+)$/i.test(url)) {
      return setLink({ ...link, error: "Enter a full link (https://…), a site page (/pricing) or an email address." });
    }

    const markdown = `[${text.replace(/([[\]])/g, "\\$1")}](${url.replace(/[()\s]/g, encodeURIComponent)})`;

    onChange(value.slice(0, link.start) + markdown + value.slice(link.end));
    setLink(null);
    placeCaret(link.start + markdown.length);
  }

  function rememberCursor() {
    cursorRef.current = textareaRef.current?.selectionStart ?? value.length;
  }

  function placeCaret(position) {
    requestAnimationFrame(() => {
      const textarea = textareaRef.current;
      if (!textarea) return;
      textarea.focus();
      textarea.setSelectionRange(position, position);
    });
  }

  // Formatted paste (Google Docs, Word, web pages) becomes Markdown so
  // headings, lists, tables, links and bold survive.
  function handlePaste(event) {
    const html = event.clipboardData?.getData("text/html");

    if (!hasRichStructure(html)) return;

    const markdown = htmlToMarkdown(html);

    if (!markdown) return;

    event.preventDefault();

    const textarea = event.currentTarget;
    const start = textarea.selectionStart ?? value.length;
    const end = textarea.selectionEnd ?? start;
    const before = value.slice(0, start);
    const after = value.slice(end);
    const lead = before && !before.endsWith("\n\n") ? (before.endsWith("\n") ? "\n" : "\n\n") : "";
    const trail = after && !after.startsWith("\n\n") ? (after.startsWith("\n") ? "\n" : "\n\n") : "";
    const inserted = `${lead}${markdown}${trail}`;

    onChange(before + inserted + after);
    placeCaret(start + inserted.length);
  }

  function handleSave(image) {
    if (dialog.mode === "insert") {
      const result = insertImageBlock(value, cursorRef.current, image);
      onChange(result.content);
      setDialog(null);
      setView("write");
      placeCaret(result.caret);
      return;
    }

    onChange(replaceImageBlock(value, dialog.index, image));
    setDialog(null);
  }

  function handleRemove(index) {
    if (window.confirm(`Remove image ${index + 1} from this article? The uploaded file is kept.`)) {
      onChange(replaceImageBlock(value, index, null));
    }
  }

  return (
    <div>
      <div className="mb-[8px] flex flex-wrap items-end justify-between gap-[10px]">
        <label
          htmlFor="content"
          className="block font-heading text-[15px] font-bold leading-[1.2] text-[#591e60]"
        >
          Blog Content
        </label>

        <div role="toolbar" aria-label="Content tools" className="flex flex-wrap gap-[8px]">
          <button
            type="button"
            className={toolButton}
            onClick={() => {
              rememberCursor();
              setDialog({ mode: "insert" });
            }}
          >
            <span aria-hidden="true">＋</span> Insert Image
          </button>

          <button
            type="button"
            className={toolButton}
            aria-expanded={Boolean(link)}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => (link ? setLink(null) : openLink())}
          >
            <span aria-hidden="true">🔗</span> Insert Link
          </button>

          <button
            type="button"
            className={toolButton}
            aria-expanded={Boolean(pdf)}
            disabled={pdf?.uploading}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => (pdf ? closePdf() : openPdf())}
          >
            <span aria-hidden="true">📄</span> Insert PDF
          </button>

          <button
            type="button"
            aria-pressed={view === "preview"}
            className={`${toolButton} ${view === "preview" ? "!bg-[#591e60] !text-white" : ""}`}
            onClick={() => setView(view === "write" ? "preview" : "write")}
          >
            {view === "write" ? "Preview" : "Back to editing"}
          </button>
        </div>
      </div>

      <p id="content-help" className="m-0 mb-[8px] text-[13px] leading-[1.4] text-[#8a7a8e]">
        Paste from Google Docs or Word to keep headings, lists, tables, links and bold (they are converted
        to Markdown). Separate paragraphs with a blank line. Put the cursor where an image should go and click Insert
        Image; it is placed after that paragraph. Image blocks start with ```image — edit them with the
        buttons below rather than by hand.
      </p>

      {/* Insert PDF panel (not a <form>: it sits inside the blog form) */}
      {pdf && (
        <div
          role="group"
          aria-label="Insert PDF"
          className="mb-[10px] rounded-[12px] border border-[#591e60]/20 bg-[#fbf6fa] p-[14px]"
          onKeyDown={(event) => {
            if (event.key === "Enter" && event.target.tagName === "INPUT" && event.target.type === "text") {
              event.preventDefault();
              uploadPdf();
            } else if (event.key === "Escape" && !pdf.uploading) {
              event.preventDefault();
              closePdf();
            }
          }}
        >
          <p className="m-0 mb-[10px] text-[13px] leading-[1.4] text-[#4D4648]">
            The PDF is placed after the paragraph where your cursor was, as a card with View and Download
            buttons. PDF only, up to 25 MB.
          </p>

          <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2">
            <label className="block">
              <span className="mb-[5px] block font-heading text-[14px] font-bold text-[#591e60]">PDF file</span>
              <input
                type="file"
                accept="application/pdf,.pdf"
                disabled={pdf.uploading}
                onChange={(event) => choosePdf(event.target.files?.[0])}
                className="block w-full rounded-[10px] border border-[#e5dbe7] bg-white px-[10px] py-[7px] text-[14px] text-[#231F20] file:mr-[10px] file:rounded-[8px] file:border-0 file:bg-[#591e60] file:px-[12px] file:py-[6px] file:file:text-[13px] file:font-semibold file:text-white"
              />
            </label>

            <label className="block">
              <span className="mb-[5px] block font-heading text-[14px] font-bold text-[#591e60]">Title shown on the card</span>
              <input
                type="text"
                value={pdf.title}
                disabled={pdf.uploading}
                onChange={(event) => setPdf({ ...pdf, title: event.target.value, error: "" })}
                placeholder="CPT 2026 therapy coding checklist"
                className="w-full rounded-[10px] border border-[#e5dbe7] bg-white px-[12px] py-[9px] text-[15px] text-[#231F20] outline-none focus:border-[#591e60]"
              />
            </label>
          </div>

          {pdf.uploading && (
            <div className="mt-[10px] flex items-center gap-[10px]" role="status">
              <progress value={pdf.progress} max={1} aria-label="PDF upload progress" className="h-[8px] flex-1 accent-[#d95959]" />
              <span className="text-[13px] text-[#4D4648]">{Math.round(pdf.progress * 100)}%</span>
            </div>
          )}

          {pdf.error && (
            <p role="alert" className="m-0 mt-[8px] text-[13px] text-[#A62828]">
              {pdf.error}
            </p>
          )}

          <div className="mt-[10px] flex flex-wrap gap-[8px]">
            <button
              type="button"
              className={`${toolButton} !border-[#d95959] !bg-[#d95959] !text-white`}
              disabled={!pdf.file || pdf.uploading}
              onClick={uploadPdf}
            >
              {pdf.uploading ? "Uploading…" : pdf.error && pdf.file ? "Retry upload" : "Upload & insert PDF"}
            </button>
            <button type="button" className={toolButton} onClick={closePdf}>
              {pdf.uploading ? "Cancel upload" : "Cancel"}
            </button>
          </div>
        </div>
      )}

      {/* Insert Link panel (not a <form>: it sits inside the blog form) */}
      {link && (
        <div
          role="group"
          aria-label="Insert link"
          className="mb-[10px] rounded-[12px] border border-[#591e60]/20 bg-[#fbf6fa] p-[14px]"
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              insertLink();
            } else if (event.key === "Escape") {
              event.preventDefault();
              setLink(null);
              placeCaret(link.end);
            }
          }}
        >
          <p className="m-0 mb-[10px] text-[13px] leading-[1.4] text-[#4D4648]">
            Select words in the content first to turn them into a link, or type the link text here.
          </p>

          <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2">
            <label className="block">
              <span className="mb-[5px] block font-heading text-[14px] font-bold text-[#591e60]">Link text</span>
              <input
                type="text"
                value={link.text}
                autoFocus={!link.text}
                onChange={(event) => setLink({ ...link, text: event.target.value, error: "" })}
                placeholder="therapy billing services"
                className="w-full rounded-[10px] border border-[#e5dbe7] bg-white px-[12px] py-[9px] text-[15px] text-[#231F20] outline-none focus:border-[#591e60]"
              />
            </label>

            <label className="block">
              <span className="mb-[5px] block font-heading text-[14px] font-bold text-[#591e60]">Link URL</span>
              <input
                type="text"
                inputMode="url"
                value={link.url}
                autoFocus={Boolean(link.text)}
                onChange={(event) => setLink({ ...link, url: event.target.value, error: "" })}
                placeholder="https://www.apta.org/ or /pricing"
                className="w-full rounded-[10px] border border-[#e5dbe7] bg-white px-[12px] py-[9px] text-[15px] text-[#231F20] outline-none focus:border-[#591e60]"
              />
            </label>
          </div>

          {link.error && (
            <p role="alert" className="m-0 mt-[8px] text-[13px] text-[#A62828]">
              {link.error}
            </p>
          )}

          <div className="mt-[10px] flex flex-wrap gap-[8px]">
            <button type="button" className={`${toolButton} !border-[#d95959] !bg-[#d95959] !text-white`} onClick={insertLink}>
              Add link
            </button>
            <button
              type="button"
              className={toolButton}
              onClick={() => {
                setLink(null);
                placeCaret(link.end);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <textarea
        ref={textareaRef}
        id="content"
        name="content"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onPaste={handlePaste}
        onSelect={rememberCursor}
        onKeyUp={rememberCursor}
        onClick={rememberCursor}
        placeholder={`Write your complete blog here.

Separate paragraphs with a blank line.`}
        required={required && view === "write"}
        rows={22}
        aria-describedby="content-help"
        hidden={view === "preview"}
        className="w-full resize-y rounded-[12px] border border-[#e5dbe7] bg-white px-[14px] py-[12px] text-[16px] leading-[1.65] text-[#231F20] outline-none transition-colors placeholder:text-[#a99aac] focus:border-[#591e60]"
      />

      {view === "preview" && (
        <section
          aria-label="Content preview"
          className="max-h-[900px] overflow-y-auto rounded-[12px] border border-[#e5dbe7] bg-white px-[16px] py-[20px] sm:px-[28px]"
        >
          <div className="mx-auto w-full max-w-[860px] after:block after:clear-both after:content-['']">
            {value.trim() ? (
              <BlogPreview markdown={value} />
            ) : (
              <p className="m-0 text-[15px] text-[#8a7a8e]">Nothing to preview yet.</p>
            )}
          </div>
        </section>
      )}

      <div className="mt-[6px] flex items-center justify-end">
        <span className="text-[12px] font-medium leading-none text-[#8a7a8e]">
          {value.length.toLocaleString()} {value.length === 1 ? "character" : "characters"}
        </span>
      </div>

      {/* ================================================= */}
      {/* IMAGES IN THIS ARTICLE */}
      {/* ================================================= */}

      {images.length > 0 && (
        <section aria-labelledby="article-images-heading" className="mt-[16px] rounded-[14px] bg-[#fbf6fa] p-[14px] sm:p-[18px]">
          <h3 id="article-images-heading" className="m-0 font-heading text-[16px] font-bold text-[#591e60]">
            Images in this article ({images.length})
          </h3>

          <ol className="m-0 mt-[12px] list-none space-y-[10px] p-0">
            {images.map((block, index) => {
              const image = block.image;
              const missingAlt = image && !image.decorative && !image.alt;

              return (
                <li
                  key={`${block.start}-${image?.src}`}
                  className="grid grid-cols-[64px_minmax(0,1fr)] items-center gap-[12px] rounded-[12px] bg-white p-[10px] sm:grid-cols-[72px_minmax(0,1fr)_auto]"
                >
                  <span className="block aspect-square overflow-hidden rounded-[8px] bg-[#f1e6f3]">
                    {image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={image.src} alt="" className="h-full w-full object-cover" />
                    )}
                  </span>

                  <div className="min-w-0 text-[14px] leading-[1.4] text-[#4D4648]">
                    <p className="m-0 font-semibold text-[#231F20]">
                      Image {index + 1}
                      {image && ` · ${image.align[0].toUpperCase()}${image.align.slice(1)}`}
                      {image?.decorative && " · Decorative"}
                    </p>
                    {!image ? (
                      <p className="m-0 text-[#A62828]">This image block is broken. Remove it and insert the image again.</p>
                    ) : missingAlt ? (
                      <p className="m-0 text-[#A62828]">Missing alt text</p>
                    ) : (
                      !image.decorative && <p className="m-0 truncate">Alt: {image.alt}</p>
                    )}
                    <p className="m-0 truncate text-[#8a7a8e]">{snippetBefore(value, block.start)}</p>
                  </div>

                  <div className="col-span-2 flex gap-[8px] sm:col-span-1">
                    {image && (
                      <button
                        type="button"
                        className={toolButton}
                        aria-label={`Edit image ${index + 1}`}
                        onClick={() => setDialog({ mode: "edit", index, image })}
                      >
                        Edit
                      </button>
                    )}
                    <button
                      type="button"
                      className={`${toolButton} !border-[#A62828]/30 !text-[#A62828] hover:!border-[#A62828]`}
                      aria-label={`Remove image ${index + 1}`}
                      onClick={() => handleRemove(index)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {dialog && (
        <ImageDialog
          initial={dialog.mode === "edit" ? dialog.image : null}
          onCancel={() => setDialog(null)}
          onSave={handleSave}
          onBusyChange={onBusyChange}
        />
      )}
    </div>
  );
}

/* =========================================================
   PREVIEW
   The same HTML the save API stores for the article page, with the
   article page's table styles (app/blog/[slug]/page.tsx).
========================================================= */

const PREVIEW_STYLES = `
  .blog-content table { width: 100%; border-collapse: collapse; margin: 20px 0; font-size: 15px; }
  .blog-content table thead { background-color: #2e7d6b; color: #ffffff; }
  .blog-content table th, .blog-content table td { border: 1px solid #ddd; padding: 12px 15px; text-align: left; }
  .blog-content table th { font-weight: 600; }
  .blog-content table tbody tr:nth-child(even) { background-color: #f9f9f9; }
  .blog-content table tbody tr:hover { background-color: #f1f1f1; }
`;

function BlogPreview({ markdown }) {
  return (
    <>
      <style>{PREVIEW_STYLES}</style>
      <div
        className="blog-content"
        style={{ lineHeight: "1.8", fontSize: "16px" }}
        dangerouslySetInnerHTML={{ __html: markdownToHtml(markdown) }}
      />
    </>
  );
}
