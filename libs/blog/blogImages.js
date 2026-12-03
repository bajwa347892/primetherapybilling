// Inline article images live inside the Markdown content as fenced blocks,
// so each image keeps its position in the text:
//
//   ```image
//   {"src":"https://…/photo.webp","alt":"…","caption":"","align":"center","width":1200,"height":800}
//   ```
//
// The admin editor, the publish API and the article renderer all read and
// write them through this module. Pure JS: safe on the server and client.

export const IMAGE_ALIGNMENTS = ["left", "center", "right"];

const BLOCK_PATTERN = /^```image[ \t]*\n([\s\S]*?)\n```[ \t]*$/gm;

function toLf(content) {
  return String(content || "").replace(/\r\n?/g, "\n");
}

/* Absolute http(s) URLs or site-relative paths only (no javascript:, data:). */
export function safeImageSrc(src) {
  const value = String(src || "").trim();

  if (value.length > 2048) return "";
  if (/^https?:\/\/[^\s"'<>]+$/i.test(value)) return value;
  if (/^\/(?!\/)[^\s"'<>]*$/.test(value)) return value;

  return "";
}

function dimension(value) {
  const number = Math.round(Number(value));

  return Number.isFinite(number) && number > 0 && number <= 20000 ? number : null;
}

/* Raw object -> clean image settings, or null when the source is unusable. */
export function normalizeImage(raw) {
  const src = safeImageSrc(raw?.src);

  if (!src) return null;

  const decorative = raw.decorative === true;

  return {
    src,
    alt: decorative ? "" : String(raw.alt || "").trim().slice(0, 300),
    caption: String(raw.caption || "").trim().slice(0, 500),
    align: IMAGE_ALIGNMENTS.includes(raw.align) ? raw.align : "center",
    width: dimension(raw.width),
    height: dimension(raw.height),
    decorative,
  };
}

export function parseImageJson(text) {
  try {
    return normalizeImage(JSON.parse(text));
  } catch {
    return null;
  }
}

/* Backticks are escaped so a caption can never close the fence early. */
export function serializeImageBlock(image) {
  const { src, alt, caption, align, width, height, decorative } = normalizeImage(image);
  const json = JSON.stringify({
    src,
    alt,
    caption,
    align,
    width,
    height,
    ...(decorative ? { decorative: true } : {}),
  }).replace(/`/g, "\\u0060");

  return "```image\n" + json + "\n```";
}

/* Every image block in order: { start, end, image } (image is null if invalid). */
export function findImageBlocks(content) {
  const text = toLf(content);
  const blocks = [];
  let match;

  BLOCK_PATTERN.lastIndex = 0;

  while ((match = BLOCK_PATTERN.exec(text)) !== null) {
    blocks.push({
      start: match.index,
      end: match.index + match[0].length,
      image: parseImageJson(match[1]),
    });
  }

  return blocks;
}

/* Valid, non-decorative inline images in order, with absolute URLs. Used by
   the article schema and the image sitemap. */
export function getContentImages(content, site) {
  return findImageBlocks(content)
    .map((block) => block.image)
    .filter((image) => image && !image.decorative)
    .map((image) => ({ ...image, src: image.src.startsWith("/") ? `${site}${image.src}` : image.src }));
}

function joinParts(before, middle, after) {
  return [before.replace(/\n+$/, ""), middle, after.replace(/^\n+/, "")]
    .filter(Boolean)
    .join("\n\n");
}

/* Inserts an image between paragraphs: at the cursor when it sits on a blank
   line, otherwise after the paragraph (or image block) holding the cursor.
   Returns the new content and the caret position just after the image. */
export function insertImageBlock(content, cursor, image) {
  const text = toLf(content);
  let position = Math.min(Math.max(Number(cursor) || 0, 0), text.length);

  const enclosing = findImageBlocks(text).find(
    (block) => position > block.start && position < block.end
  );

  if (enclosing) position = enclosing.end;

  const lineStart = text.lastIndexOf("\n", position - 1) + 1;
  const lineEnd = text.indexOf("\n", position);
  const line = text.slice(lineStart, lineEnd === -1 ? text.length : lineEnd);

  if (line.trim()) {
    const blank = text.slice(position).search(/\n[ \t]*\n/);
    position = blank === -1 ? text.length : position + blank;
  }

  const before = text.slice(0, position);
  const block = serializeImageBlock(image);
  const next = joinParts(before, block, text.slice(position));
  const caret = next.indexOf(block, Math.max(0, before.replace(/\n+$/, "").length)) + block.length;

  return { content: next, caret };
}

/* Replaces image `index` with new settings, or removes it when image is null. */
export function replaceImageBlock(content, index, image) {
  const text = toLf(content);
  const block = findImageBlocks(text)[index];

  if (!block) return text;

  return joinParts(
    text.slice(0, block.start),
    image ? serializeImageBlock(image) : "",
    text.slice(block.end)
  );
}

/* Also drops ```pdf blocks (blogPdfs.js), so previews, meta descriptions and
   reading time only count the article's text. */
export function stripImageBlocks(content) {
  return toLf(content)
    .replace(BLOCK_PATTERN, "")
    .replace(/^```pdf[ \t]*\n[\s\S]*?\n```[ \t]*$/gm, "");
}

/* Server-side: re-serializes every block from whitelisted fields and reports
   blocks that are broken or missing required alt text. */
export function sanitizeContentImages(content) {
  const text = toLf(content);
  const errors = [];
  let index = 0;

  BLOCK_PATTERN.lastIndex = 0;

  const clean = text.replace(BLOCK_PATTERN, (_, json) => {
    index += 1;
    const image = parseImageJson(json);

    if (!image) {
      errors.push(`Image ${index} has a missing or invalid image URL.`);
      return "";
    }

    if (!image.decorative && !image.alt) {
      errors.push(`Image ${index} needs alt text, or must be marked decorative.`);
    }

    return serializeImageBlock(image);
  });

  return { content: clean, errors };
}
