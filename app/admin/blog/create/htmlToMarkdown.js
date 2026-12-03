/* =========================================================
   PASTED HTML -> MARKDOWN
   The content field is Markdown. Pasting from Google Docs, Word
   or a web page into a plain textarea keeps only the text, so
   headings, lists, tables, links and bold are lost. This turns
   the clipboard's HTML into the same Markdown the article renders.
   Only structure and text are kept: no raw HTML, no styles, no
   pasted images (use Insert Image), no non-http(s)/mailto links.
========================================================= */

const BLOCK_TAGS = new Set([
  "ADDRESS", "ARTICLE", "ASIDE", "BLOCKQUOTE", "DIV", "DL", "FIGURE", "FOOTER",
  "H1", "H2", "H3", "H4", "H5", "H6", "HEADER", "HR", "LI", "MAIN", "OL", "P",
  "PRE", "SECTION", "TABLE", "UL",
]);

const BLOCK_SELECTOR = Array.from(BLOCK_TAGS, (tag) => tag.toLowerCase()).join(",");

const SKIP_TAGS = new Set([
  "SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "IFRAME", "OBJECT", "SVG",
  "IMG", "PICTURE", "VIDEO", "AUDIO", "CANVAS", "BUTTON", "INPUT", "SELECT",
  "TEXTAREA", "META", "LINK", "TITLE", "HEAD",
]);

function escapeText(text) {
  return text.replace(/([\\`*_[\]<>])/g, "\\$1");
}

function cleanHref(href) {
  // Google Docs bookmarks are <a id="…"> with no href (getAttribute -> null).
  let url = String(href || "").trim();

  // Google Docs wraps external links in a redirect.
  try {
    const parsed = new URL(url);
    if (/(^|\.)google\.[a-z.]+$/.test(parsed.hostname) && parsed.pathname === "/url") {
      url = parsed.searchParams.get("q") || url;
    }
  } catch {
    return "";
  }

  return /^(https?:|mailto:)/i.test(url) ? url : "";
}

function styleOf(node) {
  return (node.getAttribute?.("style") || "").toLowerCase();
}

function isBoldStyle(style) {
  const weight = style.match(/font-weight\s*:\s*(\w+)/)?.[1];
  return weight === "bold" || weight === "bolder" || Number(weight) >= 600;
}

function isNormalWeight(style) {
  const weight = style.match(/font-weight\s*:\s*(\w+)/)?.[1];
  return weight === "normal" || (weight && Number(weight) < 600);
}

/* ---------- inline content ---------- */

function wrap(marker, text) {
  const match = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
  return match[2] ? `${match[1]}${marker}${match[2]}${marker}${match[3]}` : text;
}

function inline(node) {
  if (node.nodeType === 3) {
    return escapeText(node.nodeValue.replace(/[\s ]+/g, " "));
  }

  if (node.nodeType !== 1 || SKIP_TAGS.has(node.tagName)) return "";

  const tag = node.tagName;

  if (tag === "BR") return "\n";

  const text = Array.from(node.childNodes).map(inline).join("");
  const style = styleOf(node);

  if (tag === "A") {
    const href = cleanHref(node.getAttribute("href"));
    const label = text.trim();
    return href && label ? `[${label}](${href.replace(/[()\s]/g, encodeURIComponent)})` : text;
  }

  if (tag === "CODE" || tag === "KBD" || tag === "SAMP") {
    const raw = node.textContent.replace(/\s+/g, " ");
    return raw.trim() ? `\`${raw.replace(/`/g, "'")}\`` : raw;
  }

  // Google Docs wraps the whole selection in <b style="font-weight:normal">.
  const bold = ((tag === "B" || tag === "STRONG") && !isNormalWeight(style)) || isBoldStyle(style);
  const italic = tag === "EM" || tag === "I" || /font-style\s*:\s*italic/.test(style);

  let result = text;
  if (italic) result = wrap("_", result);
  if (bold) result = wrap("**", result);
  return result;
}

function inlineText(node) {
  return inline(node)
    .replace(/\*\*\s*\*\*/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

/* ---------- tables ---------- */

// Paragraphs inside a cell are joined with a space (Markdown cells are one line).
function cellText(cell) {
  const parts = [];
  blocks(cell, parts, 0);
  return parts.join(" ").replace(/^#{1,6} /gm, "");
}

function tableToMarkdown(table) {
  const rows = Array.from(table.querySelectorAll("tr")).filter(
    (row) => row.closest("table") === table
  );

  const cells = rows
    .map((row) =>
      Array.from(row.children)
        .filter((cell) => cell.tagName === "TD" || cell.tagName === "TH")
        .map((cell) =>
          cellText(cell)
            .replace(/\n+/g, " ")
            .replace(/^\*\*([\s\S]*)\*\*$/, "$1")
            .replace(/\|/g, "\\|")
        )
    )
    .filter((row) => row.some(Boolean));

  if (!cells.length) return "";

  const columns = Math.max(...cells.map((row) => row.length));

  // A single-column "table" (callout box) reads better as paragraphs.
  if (columns === 1) return cells.map((row) => row[0]).join("\n\n");

  const line = (row) =>
    `| ${Array.from({ length: columns }, (_, index) => row[index] || "").join(" | ")} |`;

  return [
    line(cells[0]),
    `| ${Array.from({ length: columns }, () => "---").join(" | ")} |`,
    ...cells.slice(1).map(line),
  ].join("\n");
}

/* ---------- blocks ---------- */

function listToMarkdown(list, depth) {
  const ordered = list.tagName === "OL";
  let number = Number(list.getAttribute("start")) || 1;
  const items = [];

  for (const item of list.children) {
    if (item.tagName !== "LI") continue;

    // Google Docs flattens nested lists and marks depth with aria-level.
    const level = Math.max(depth, (Number(item.getAttribute("aria-level")) || 1) - 1);
    const indent = "  ".repeat(level);
    const marker = ordered ? `${number++}.` : "-";
    const textParts = [];
    const nested = [];

    for (const child of item.childNodes) {
      if (child.nodeType === 1 && (child.tagName === "UL" || child.tagName === "OL")) {
        nested.push(listToMarkdown(child, level + 1));
      } else if (child.nodeType === 1 && BLOCK_TAGS.has(child.tagName)) {
        textParts.push(inlineText(child));
      } else {
        textParts.push(inline(child));
      }
    }

    const text = textParts.join(" ").replace(/\s+/g, " ").trim();
    if (text) items.push(`${indent}${marker} ${text}`);
    items.push(...nested.filter(Boolean));
  }

  return items.join("\n");
}

function blocks(node, out, headingShift) {
  let buffer = "";

  const flush = () => {
    const text = buffer.replace(/[ \t]+/g, " ").trim();
    if (text) out.push(text);
    buffer = "";
  };

  for (const child of node.childNodes) {
    if (child.nodeType !== 1) {
      buffer += inline(child);
      continue;
    }

    const tag = child.tagName;

    if (SKIP_TAGS.has(tag)) continue;

    // Inline wrappers around blocks (Google Docs' outer <b>) are containers.
    if (!BLOCK_TAGS.has(tag) && !child.querySelector(BLOCK_SELECTOR)) {
      buffer += inline(child);
      continue;
    }

    flush();

    if (/^H[1-6]$/.test(tag)) {
      const text = inlineText(child).replace(/\n+/g, " ").replace(/^\*\*([\s\S]*)\*\*$/, "$1");
      const level = Math.min(6, Math.max(2, Number(tag[1]) + headingShift));
      if (text) out.push(`${"#".repeat(level)} ${text}`);
    } else if (tag === "P" || tag === "PRE" || tag === "ADDRESS") {
      const text = inlineText(child);
      // Keep a literal "1." / "-" / "#" at the start from turning into a list or heading.
      if (text) out.push(text.replace(/^(\d+)([.)]\s)/, "$1\\$2").replace(/^([#>+-])/, "\\$1"));
    } else if (tag === "UL" || tag === "OL") {
      const list = listToMarkdown(child, 0);
      if (list) out.push(list);
    } else if (tag === "TABLE") {
      const table = tableToMarkdown(child);
      if (table) out.push(table);
    } else if (tag === "BLOCKQUOTE") {
      const inner = [];
      blocks(child, inner, headingShift);
      if (inner.length) out.push(inner.join("\n\n").replace(/^/gm, "> "));
    } else if (tag === "HR") {
      out.push("---");
    } else {
      blocks(child, out, headingShift);
    }
  }

  flush();
}

/* Returns Markdown, or "" when the HTML has nothing worth converting. */
export function htmlToMarkdown(html) {
  if (typeof DOMParser === "undefined" || !html) return "";

  const doc = new DOMParser().parseFromString(html, "text/html");
  const body = doc.body;

  if (!body) return "";

  // The article title is the page's only H1, so pasted headings start at H2.
  const headingShift = body.querySelector("h1") ? 1 : 0;
  const out = [];

  blocks(body, out, headingShift);

  return out.join("\n\n").replace(/\n{3,}/g, "\n\n").trim();
}

/* True when the clipboard HTML carries structure a plain-text paste would lose. */
export function hasRichStructure(html) {
  return /<(h[1-6]|ul|ol|table|a\s|strong|b[\s>]|em|i[\s>]|blockquote)\b/i.test(html || "") ||
    /font-weight\s*:\s*(bold|[6-9]00)/i.test(html || "");
}
