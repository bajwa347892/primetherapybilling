import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

// Blog admin access: one shared password (BLOG_ADMIN_PASSWORD) exchanged for
// a signed, httpOnly session cookie. Changing the password signs everyone out.

export const BLOG_ADMIN_COOKIE = "blog_admin_session";

const SESSION_SECONDS = 60 * 60 * 12;

function getSecret() {
  return process.env.BLOG_ADMIN_PASSWORD || "";
}

function sign(value, secret) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

function safeEqual(a, b) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);

  return left.length === right.length && timingSafeEqual(left, right);
}

export function isBlogAdminConfigured() {
  return Boolean(getSecret());
}

export function checkBlogAdminPassword(password) {
  const secret = getSecret();

  if (!secret || typeof password !== "string") return false;

  // Compare fixed-length digests so the check doesn't leak the length.
  return safeEqual(sign(password, "blog-admin"), sign(secret, "blog-admin"));
}

export async function startBlogAdminSession() {
  const expires = Date.now() + SESSION_SECONDS * 1000;
  const cookieStore = await cookies();

  cookieStore.set(BLOG_ADMIN_COOKIE, `${expires}.${sign(`session.${expires}`, getSecret())}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

export async function endBlogAdminSession() {
  (await cookies()).delete(BLOG_ADMIN_COOKIE);
}

export async function isBlogAdmin() {
  const secret = getSecret();
  const value = (await cookies()).get(BLOG_ADMIN_COOKIE)?.value || "";
  const [expires, signature] = value.split(".");

  if (!secret || !expires || !signature || Number(expires) < Date.now()) {
    return false;
  }

  return safeEqual(signature, sign(`session.${expires}`, secret));
}

export function unauthorizedResponse() {
  return Response.json(
    { message: "Your admin session has expired. Please sign in again." },
    { status: 401 }
  );
}
