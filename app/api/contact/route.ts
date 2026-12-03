import nodemailer from "nodemailer";
import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";

// Every website form posts here and the lead is emailed to EMAIL_TO.
// Each lead email carries its tracking: the page the form was sent from, where the visitor first
// landed (with UTM tags) and the referrer. That comes from the ptb_lead_attribution cookie set by
// components/LeadAttribution.tsx, which the browser sends with every form, so no form has to pass it.
const ATTRIBUTION_COOKIE = "ptb_lead_attribution";
const NOT_AVAILABLE = "Not available";

// Fields shown in their own rows; anything else a form sends goes under "Additional Information"
const MAIN_FIELDS = new Set(["name", "email", "phone", "message", "source", "website"]);
const ATTRIBUTION_FIELDS = [
  "sourcePage",
  "landingPage",
  "referrer",
  "utmSource",
  "utmMedium",
  "utmCampaign",
  "utmTerm",
  "utmContent",
] as const;

type Attribution = Record<(typeof ATTRIBUTION_FIELDS)[number], string>;

function formatUSPhone(phone: string) {
  const cleaned = phone.replace(/\D/g, "");

  if (cleaned.length === 10) {
    return `+1 (${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
  }

  if (cleaned.length === 11 && cleaned.startsWith("1")) {
    return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
  }

  return phone; // fallback
}

function escapeHtml(value: unknown) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const text = (value: unknown) => String(value ?? "").trim().slice(0, 2000);

function readCookie(req: Request, name: string) {
  const cookies = req.headers.get("cookie") || "";
  const match = cookies.split(";").map((c) => c.trim()).find((c) => c.startsWith(`${name}=`));

  return match ? match.slice(name.length + 1) : "";
}

// Where the lead came from: values the form sent win, then the visit cookie, then the request itself
function attributionFor(req: Request, body: Record<string, unknown>): Attribution {
  let saved: Partial<Attribution> = {};

  try {
    saved = JSON.parse(decodeURIComponent(readCookie(req, ATTRIBUTION_COOKIE)) || "{}");
  } catch {
    saved = {};
  }

  // The browser sends the page the form was on as the Referer of this request
  let sourcePage = "";
  try {
    const page = new URL(req.headers.get("referer") || "");
    sourcePage = page.pathname + page.search;
  } catch {}

  const pick = (key: keyof Attribution, fallback = "") => text(body[key]) || text(saved[key]) || fallback;

  return {
    sourcePage: pick("sourcePage", sourcePage),
    landingPage: pick("landingPage"),
    referrer: pick("referrer"),
    utmSource: pick("utmSource"),
    utmMedium: pick("utmMedium"),
    utmCampaign: pick("utmCampaign"),
    utmTerm: pick("utmTerm"),
    utmContent: pick("utmContent"),
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const { name, email, practice, phone, message, source } = body;

    // ✅ validation
    if (!name || !email || !practice || !phone || !message) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // ✅ USA phone validation
    const usPhoneRegex =
      /^(\+1\s?)?(\(?\d{3}\)?[\s.-]?)\d{3}[\s.-]?\d{4}$/;

    if (!usPhoneRegex.test(phone)) {
      return NextResponse.json(
        { error: "Invalid US phone number" },
        { status: 400 }
      );
    }

    const leadId = randomUUID();
    const tracking = attributionFor(req, body);
    const show = (value: string) => value || NOT_AVAILABLE;

    // Everything else the form sent (practice, specialty, providers, consent, ...)
    const additional: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(body)) {
      if (MAIN_FIELDS.has(key) || (ATTRIBUTION_FIELDS as readonly string[]).includes(key)) continue;
      if (value === "" || value === null || value === undefined) continue;
      additional[key] = typeof value === "string" ? text(value) : value;
    }

    const rows: [string, string][] = [
      ["Name", text(name)],
      ["Email", text(email)],
      ["Phone", formatUSPhone(text(phone))],
      ["Message", text(message)],
      ["Form", text(source) || "Website"],
      ["Source Page", show(tracking.sourcePage)],
      ["Landing Page", show(tracking.landingPage)],
      ["Referrer", tracking.referrer || "Direct / Not available"],
      ["UTM Source", show(tracking.utmSource)],
      ["UTM Medium", show(tracking.utmMedium)],
      ["UTM Campaign", show(tracking.utmCampaign)],
      ["UTM Term", show(tracking.utmTerm)],
      ["UTM Content", show(tracking.utmContent)],
    ];
    const additionalJson = JSON.stringify(additional, null, 2);

    // ✅ transporter
    const transporter = nodemailer.createTransport({
      host: "smtp.hostinger.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // ✅ send email
    await transporter.sendMail({
      from: `"Website Lead" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      subject: `New Lead - ${text(source) || "Website"}`,

      html: `
        <h2>New Lead Received</h2>
        ${rows.map(([label, value]) => `<p><b>${label}:</b><br/>${escapeHtml(value)}</p>`).join("\n")}
        <p><b>Additional Information:</b></p>
        <pre style="background:#f6f1f7;padding:12px;border-radius:8px;white-space:pre-wrap;">${escapeHtml(additionalJson)}</pre>
        <p><b>Lead ID:</b><br/>${leadId}</p>
      `,

      text: [
        ...rows.map(([label, value]) => `${label}:\n${value}\n`),
        `Additional Information:\n\n${additionalJson}`,
        `Lead ID:\n${leadId}`,
      ].join("\n"),

      replyTo: text(email),
    });

    return NextResponse.json({ success: true, leadId });

  } catch (error: any) {
    console.log("EMAIL ERROR:", error);

    return NextResponse.json(
      { error: error.message || "Server error" },
      { status: 500 }
    );
  }
}
