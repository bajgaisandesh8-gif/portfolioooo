import { NextResponse } from "next/server";
import { siteUrl } from "@/lib/site";

export const runtime = "nodejs";

const json = (data: unknown, status = 200) =>
  NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(req: Request) {
  // Contact submissions are browser-originated. Reject cross-origin requests before parsing data.
  const origin = req.headers.get("origin");
  if (!origin) return json({ error: "Request origin could not be verified." }, 403);
  try {
    const originUrl = new URL(origin);
    const requestUrl = new URL(req.url);
    const allowedOrigins = new Set([new URL(siteUrl).origin, requestUrl.origin]);
    if (!allowedOrigins.has(originUrl.origin)) {
      return json({ error: "Cross-origin requests are not accepted." }, 403);
    }
  } catch {
    return json({ error: "Invalid request origin." }, 403);
  }

  const contentType = req.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return json({ error: "Content-Type must be application/json." }, 415);
  }

  const declaredLength = Number(req.headers.get("content-length") || 0);
  if (declaredLength > 8192) return json({ error: "Request is too large." }, 413);

  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (new TextEncoder().encode(raw).byteLength > 8192) {
      return json({ error: "Request is too large." }, 413);
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return json({ error: "Invalid request." }, 400);
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return json({ error: "Invalid request." }, 400);
  }

  // Honeypot and minimum completion time are lightweight spam signals, not a CAPTCHA.
  const elapsed = typeof body.elapsedMs === "number" ? body.elapsedMs : 0;
  if (body.website || elapsed < 2500) return json({ ok: true });

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (
    !name || name.length > 100 ||
    !emailValid || email.length > 150 ||
    !subject || subject.length > 150 ||
    message.length < 5 || message.length > 2000
  ) {
    return json({ error: "Please check the name, email, subject and message fields." }, 422);
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!supabaseUrl || !publishableKey) {
    return json({ error: "Contact storage is not configured yet." }, 503);
  }

  try {
    const baseUrl = supabaseUrl.endsWith("/") ? supabaseUrl.slice(0, -1) : supabaseUrl;
    const response = await fetch(`${baseUrl}/rest/v1/contact_messages`, {
      method: "POST",
      headers: {
        apikey: publishableKey,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ name, email, subject, message }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error("Supabase contact insert failed:", response.status);
      return json({ error: "The message could not be saved. Please try again later." }, 502);
    }
    return json({ ok: true });
  } catch {
    return json({ error: "Could not reach the message database. Please try again." }, 502);
  }
}
