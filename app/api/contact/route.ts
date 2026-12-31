// Server-only contact delivery through the studio's Hostinger mailbox.
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 30;

const recipient = "hello@createnew.studio";
const windowMs = 10 * 60 * 1000;
const attempts = new Map<string, { count: number; reset: number }>();

function limited(key: string, limit: number, now: number) {
  const entry = attempts.get(key);
  if (entry && now < entry.reset) {
    if (entry.count >= limit) return true;
    entry.count++;
    return false;
  }
  attempts.set(key, { count: 1, reset: now + windowMs });
  return false;
}

export async function POST(request: Request) {
  const fail = (status: number) => NextResponse.json({ ok: false }, { status });

  // Only accept JSON posted from the same website. Preview deployments also work.
  const origin = request.headers.get("origin");
  const expectedOrigin = new URL(request.url).origin;
  if (origin !== expectedOrigin) return fail(403);
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return fail(415);
  }
  const size = Number(request.headers.get("content-length") ?? 0);
  if (size > 32768) return fail(413);

  let data: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw, "utf8") > 32768) return fail(413);
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fail(400);
    data = parsed as Record<string, unknown>;
  } catch {
    return fail(400);
  }

  // Hidden honeypot rejects simple automated submissions without changing the UI.
  if (typeof data.website !== "string" || data.website !== "") return fail(400);
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  if (!name || name.length > 150 || /[\r\n]/.test(name) ||
      email.length > 254 || !/^[^\s@<>,;:"\\]+@[^\s@<>,;:"\\]+\.[^\s@<>,;:"\\]+$/.test(email) ||
      !message || message.length > 10000) {
    return fail(400);
  }

  // Best-effort throttling per warm function instance; a shared WAF is needed
  // for a strict site-wide limit across multiple serverless instances.
  const now = Date.now();
  for (const [key, entry] of attempts) {
    if (now >= entry.reset) attempts.delete(key);
  }
  const ip = request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (attempts.size >= 2000 || limited("global", 30, now) || limited("ip:" + ip, 5, now)) {
    return fail(429);
  }

  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  if (user !== recipient || !pass) return fail(503);

  const transport = nodemailer.createTransport({
    host: "smtp.hostinger.com",
    port: 465,
    secure: true,
    auth: { user, pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 12000,
  });

  try {
    // From and To are fixed to the authenticated mailbox. Only Reply-To
    // uses the visitor address, preventing From spoofing and open relaying.
    const info = await transport.sendMail({
      from: { name: "Create New Website", address: user },
      to: recipient,
      replyTo: email,
      subject: "New website project inquiry",
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
    if (!info.accepted?.length) return fail(502);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact SMTP delivery failed", error instanceof Error ? error.name : "unknown");
    return fail(502);
  } finally {
    transport.close();
  }
}
