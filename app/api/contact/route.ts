import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: { name?: string; email?: string; subject?: string; message?: string; website?: string; elapsedMs?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Spam traps: the hidden "website" field (people never fill it) and forms submitted faster than a
  // person can type (or posted directly without the page). Bots get a fake success and nothing is stored.
  const elapsed = typeof body.elapsedMs === "number" ? body.elapsedMs : 0;
  if (body.website || elapsed < 2500) return NextResponse.json({ ok: true });

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();

  const emailParts = email.split("@");
  const emailValid = emailParts.length === 2 && Boolean(emailParts[0]) && Boolean(emailParts[1]) &&
    emailParts[1].includes(".") && !/\s/.test(email);

  if (
    !name || name.length > 100 ||
    !emailValid || email.length > 150 ||
    !subject || subject.length > 150 ||
    message.length < 5 || message.length > 2000
  ) {
    return NextResponse.json({ error: "Please check the name, email, subject and message fields." }, { status: 422 });
  }

  const supabaseUrl = process.env.SUPABASE_URL;
  const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!supabaseUrl || !publishableKey) {
    return NextResponse.json({ error: "Contact storage is not configured yet." }, { status: 503 });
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
      return NextResponse.json({ error: "The message could not be saved. Please try again later." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not reach the message database. Please try again." }, { status: 502 });
  }
}
