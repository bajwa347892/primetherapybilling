// Inline PDFs live inside the Markdown content as fenced blocks, like images
// (see blogImages.js), so each one keeps its position in the text:
//
//   ```pdf
//   {"src":"https://…/guide.pdf","title":"CDT 2026 checklist","size":482113}
//   ```
//
// The article renders each block as a card with View and Download buttons.
// Pure JS: safe on the server and client.

const BLOCK_PATTERN = /^```pdf[ \t]*\n([\s\S]*?)\n```[ \t]*$/gm;
const ANY_BLOCK_PATTERN = /^```(?:image|pdf)[ \t]*\n[\s\S]*?\n```[ \t]*$/gm;

function toLf(content) {
  return String(content || "").replace(/\r\n?/g, "\n");
}

/* https URLs ending in .pdf, or site paths ending in .pdf. */
export function safePdfSrc(src) {
  const value = String(src || "").trim();

  if (value.length > 2048) return "";
  if (/^https:\/\/[^\s"'<>]+\.pdf$/i.test(value)) return value;
  if (/^\/(?!\/)[^\s"'<>]*\.pdf$/i.test(value)) return value;

  return "";
}

export function normalizePdf(raw) {
  const src = safePdfSrc(raw?.src);

  if (!src) return null;

  const size = Math.round(Number(raw.size));

  return {
    src,
    title: String(raw.title || "").trim().slice(0, 200),
    size: Number.isFinite(size) && size > 0 ? size : null,
  };
}

export function parsePdfJson(text) {
  try {
    return normalizePdf(JSON.parse(text));
  } catch {
    return null;
  }
}

/* Backticks are escaped so a title can never close the fence early. */
export function serializePdfBlock(pdf) {
  const { src, title, size } = normalizePdf(pdf);
  const json = JSON.stringify({ src, title, size }).replace(/`/g, "\\u0060");

  return "```pdf\n" + json + "\n```";
}

export function findPdfBlocks(content) {
  const text = toLf(content);
  const blocks = [];
  let match;

  BLOCK_PATTERN.lastIndex = 0;

  while ((match = BLOCK_PATTERN.exec(text)) !== null) {
    blocks.push({ start: match.index, end: match.index + match[0].length, pdf: parsePdfJson(match[1]) });
  }

  return blocks;
}

/* Inserts a PDF between paragraphs, the same way images are placed: at the
   cursor on a blank line, otherwise after the paragraph or block holding it. */
export function insertPdfBlock(content, cursor, pdf) {
  const text = toLf(content);
  let position = Math.min(Math.max(Number(cursor) || 0, 0), text.length);
  let match;

  ANY_BLOCK_PATTERN.lastIndex = 0;

  while ((match = ANY_BLOCK_PATTERN.exec(text)) !== null) {
    const end = match.index + match[0].length;
    if (position > match.index && position < end) position = end;
  }

  const lineStart = text.lastIndexOf("\n", position - 1) + 1;
  const lineEnd = text.indexOf("\n", position);
  const line = text.slice(lineStart, lineEnd === -1 ? text.length : lineEnd);

  if (line.trim()) {
    const blank = text.slice(position).search(/\n[ \t]*\n/);
    position = blank === -1 ? text.length : position + blank;
  }

  const before = text.slice(0, position).replace(/\n+$/, "");
  const after = text.slice(position).replace(/^\n+/, "");
  const block = serializePdfBlock(pdf);
  const next = [before, block, after].filter(Boolean).join("\n\n");
  const caret = next.indexOf(block, before.length) + block.length;

  return { content: next, caret };
}

export function stripPdfBlocks(content) {
  return toLf(content).replace(BLOCK_PATTERN, "");
}

/* Server-side: re-serializes every PDF block from whitelisted fields. */
export function sanitizeContentPdfs(content) {
  const errors = [];
  let index = 0;

  BLOCK_PATTERN.lastIndex = 0;

  const clean = toLf(content).replace(BLOCK_PATTERN, (_, json) => {
    index += 1;
    const pdf = parsePdfJson(json);

    if (!pdf) {
      errors.push(`PDF ${index} has a missing or invalid PDF link.`);
      return "";
    }

    if (!pdf.title) {
      errors.push(`PDF ${index} needs a title.`);
    }

    return serializePdfBlock(pdf);
  });

  return { content: clean, errors };
}

export function formatFileSize(bytes) {
  if (!bytes) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
