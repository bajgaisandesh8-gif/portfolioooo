import { NextResponse } from "next/server";
// Set CONTACT_WEBHOOK_URL (e.g. a Formspree/Make/Slack-compatible endpoint) to deliver messages.
// Without it this returns 503 and the form falls back to the visitor's email app.
export async function POST(req: Request) {
  let b: { name?: string; email?: string; message?: string; website?: string };
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (b.website) return NextResponse.json({ ok: true }); // honeypot
  const name = (b.name ?? "").trim(), email = (b.email ?? "").trim(), message = (b.message ?? "").trim();
  if (!name || name.length > 100 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || message.length < 5 || message.length > 3000)
    return NextResponse.json({ error: "Please check your name, email and message." }, { status: 422 });
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return NextResponse.json({ error: "not_configured" }, { status: 503 });
  const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ name, email, message }) });
  return r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "Delivery failed" }, { status: 502 });
}
