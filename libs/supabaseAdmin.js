import { createClient } from "@supabase/supabase-js";

// Server-only Supabase client with the service-role key, used by the blog admin to store
// inline images and PDFs in public Supabase Storage buckets. Never import this in client code.
// Created on first use, so a missing key only breaks uploads, not the build or other pages.

let client;

export function getSupabaseAdmin() {
  if (client) return client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url) throw new Error("NEXT_PUBLIC_SUPABASE_URL is missing.");
  if (!key) throw new Error("SUPABASE_SERVICE_ROLE_KEY is missing.");

  client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return client;
}
