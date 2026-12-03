import { marked } from "marked";
import { parseImageJson } from "./blogImages";
import { formatFileSize, parsePdfJson } from "./blogPdfs";

/* =========================================================
   BLOG MARKDOWN -> HTML
   The admin editor writes Markdown (with ```image and ```pdf blocks, see
   blogImages.js and blogPdfs.js). The public article page shows the Blog
   table's `content` column as HTML, so every save stores both: the Markdown
   (contentMarkdown, for editing) and this HTML (content, for the page).
   Styles are inline, like the HTML older posts were saved with, so articles
   look right without any change to the article page. Pure JS: used by the
   save API on the server and by the editor's live preview in the browser.
========================================================= */

const PURPLE = "#591e60";
const CORAL = "#d95959";

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Only web links, site paths, page anchors, email and phone links survive
function safeHref(href) {
  const value = String(href || "").trim();

  return /^(https?:\/\/|mailto:|tel:|\/|#)/i.test(value) ? value : "";
}

function imageHtml(image) {
  if (!image) return "";

  const size = image.width && image.height ? ` width="${image.width}" height="${image.height}"` : "";
  const figure = {
    center: "margin:24px auto;max-width:100%;text-align:center;",
    left: "float:left;margin:6px 24px 16px 0;max-width:45%;",
    right: "float:right;margin:6px 0 16px 24px;max-width:45%;",
  }[image.align] || "margin:24px auto;max-width:100%;text-align:center;";
  const caption = image.caption
    ? `<figcaption style="margin-top:8px;font-size:14px;line-height:1.5;color:#666666;">${escapeHtml(image.caption)}</figcaption>`
    : "";

  return (
    `<figure style="${figure}">` +
    `<img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.decorative ? "" : image.alt)}"${size} loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:12px;" />` +
    caption +
    `</figure>`
  );
}

function pdfHtml(pdf) {
  if (!pdf) return "";

  const size = formatFileSize(pdf.size);
  const button = "display:inline-block;padding:8px 16px;border-radius:8px;font-size:14px;font-weight:600;text-decoration:none;";

  return (
    `<div style="display:flex;flex-wrap:wrap;align-items:center;gap:14px;margin:24px 0;padding:16px 18px;border:1px solid rgba(89,30,96,0.18);border-radius:14px;background:#fbf6fa;clear:both;">` +
    `<span aria-hidden="true" style="font-size:28px;line-height:1;">&#128196;</span>` +
    `<span style="flex:1;min-width:180px;">` +
    `<strong style="display:block;color:${PURPLE};">${escapeHtml(pdf.title)}</strong>` +
    `<span style="font-size:13px;color:#666666;">PDF${size ? ` &middot; ${size}` : ""}</span>` +
    `</span>` +
    `<a href="${escapeHtml(pdf.src)}" target="_blank" rel="noopener noreferrer" style="${button}background:${PURPLE};color:#ffffff;">View</a>` +
    `<a href="${escapeHtml(pdf.src)}" download style="${button}border:1px solid ${PURPLE};color:${PURPLE};">Download</a>` +
    `</div>`
  );
}

const HEADING_STYLE = {
  1: `font-size:32px;line-height:1.25;margin:32px 0 16px;`,
  2: `font-size:26px;line-height:1.3;margin:32px 0 14px;`,
  3: `font-size:22px;line-height:1.35;margin:28px 0 12px;`,
  4: `font-size:19px;line-height:1.4;margin:24px 0 10px;`,
  5: `font-size:17px;line-height:1.4;margin:20px 0 8px;`,
  6: `font-size:16px;line-height:1.4;margin:20px 0 8px;`,
};

function renderer() {
  const r = new marked.Renderer();

  r.code = (code, infostring) => {
    const lang = String(infostring || "").trim().split(/\s+/)[0];

    if (lang === "image") return imageHtml(parseImageJson(code));
    if (lang === "pdf") return pdfHtml(parsePdfJson(code));

    return `<pre style="margin:0 0 16px;padding:14px 16px;overflow-x:auto;border-radius:10px;background:#f6f1f7;font-size:14px;"><code>${escapeHtml(code)}</code></pre>`;
  };
  r.heading = (text, level) =>
    `<h${level} style="${HEADING_STYLE[level]}font-weight:700;color:${PURPLE};clear:both;">${text}</h${level}>`;
  r.paragraph = (text) => `<p style="margin-bottom: 16px;">${text}</p>`;
  r.list = (body, ordered, start) => {
    const tag = ordered ? "ol" : "ul";
    const from = ordered && start !== 1 && start !== "" ? ` start="${Number(start) || 1}"` : "";

    return `<${tag}${from} style="margin:0 0 16px;padding-left:24px;list-style:${ordered ? "decimal" : "disc"};">${body}</${tag}>`;
  };
  r.listitem = (text) => `<li style="margin-bottom:6px;">${text}</li>`;
  r.blockquote = (quote) =>
    `<blockquote style="margin:0 0 16px;padding:8px 0 8px 18px;border-left:4px solid ${CORAL};color:#444444;font-style:italic;">${quote}</blockquote>`;
  r.hr = () => `<hr style="margin:28px 0;border:0;border-top:1px solid #e5dbe7;" />`;
  r.link = (href, title, text) => {
    const url = safeHref(href);

    if (!url) return text;

    const external = /^https?:\/\//i.test(url) && !/^https?:\/\/(www\.)?primetherapybilling\.com/i.test(url);
    const titleAttr = title ? ` title="${escapeHtml(title)}"` : "";
    const target = external ? ` target="_blank" rel="noopener noreferrer"` : "";

    return `<a href="${escapeHtml(url)}"${titleAttr}${target} style="color:${PURPLE};font-weight:600;text-decoration:underline;text-decoration-color:rgba(217,89,89,0.5);text-underline-offset:3px;">${text}</a>`;
  };
  // Plain Markdown images (![alt](src)) are allowed too; Insert Image blocks are preferred
  r.image = (href, title, text) => {
    const url = safeHref(href);

    return url
      ? `<img src="${escapeHtml(url)}" alt="${escapeHtml(text)}" loading="lazy" decoding="async" style="display:block;max-width:100%;height:auto;margin:20px auto;border-radius:12px;" />`
      : "";
  };
  r.strong = (text) => `<strong>${text}</strong>`;
  r.em = (text) => `<em>${text}</em>`;
  r.codespan = (code) =>
    `<code style="padding:1px 6px;border-radius:6px;background:#f6f1f7;font-size:0.92em;">${code}</code>`;

  return r;
}

/* Markdown (with image and PDF blocks) -> the HTML stored for the article page */
export function markdownToHtml(markdown) {
  const text = String(markdown || "").replace(/\r\n?/g, "\n").trim();

  if (!text) return "";

  // Floated images end with the article, so the next content never wraps beside them
  return `${marked.parse(text, { renderer: renderer(), gfm: true, breaks: false, headerIds: false, mangle: false })}<div style="clear:both;"></div>`;
}
