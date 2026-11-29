import { NextResponse } from "next/server";
import { site } from "@/content/site";

const TOPICS = ["UI/UX design role", "Product management role", "Developer role", "Something else"];
const REPLIES = ["Email", "WhatsApp"];
const hits = new Map(); // best-effort rate limit: 5 messages per 10 minutes per visitor
const limited = (ip) => {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 600000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
};
const bad = (error, status = 400) => NextResponse.json({ error }, { status });

export async function POST(req) {
  let b;
  try { b = await req.json(); } catch { return bad("bad_request"); }
  if (b.website) return NextResponse.json({ ok: true }); // hidden spam-trap field was filled in

  const name = String(b.name || "").trim();
  const email = String(b.email || "").trim();
  const phone = String(b.phone || "").trim();
  const message = String(b.message || "").trim();
  const topic = TOPICS.includes(b.topic) ? b.topic : "Something else";
  const reply = REPLIES.includes(b.reply) ? b.reply : "Email";

  if (!name || name.length > 100) return bad("name");
  if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 200) return bad("email");
  if (reply === "WhatsApp" && !/^[+\d][\d\s\-()]{6,24}$/.test(phone)) return bad("phone");
  if (message.length < 5 || message.length > 3000) return bad("message");

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return bad("rate_limited", 429);

  const key = process.env.RESEND_API_KEY;
  if (!key) return bad("not_configured", 503);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO || site.email],
        reply_to: email,
        subject: `Portfolio message from ${name} (${topic})`,
        text: `${message}\n\n---\nName: ${name}\nEmail: ${email}\nTopic: ${topic}\nPreferred reply: ${reply}${reply === "WhatsApp" ? ` (${phone})` : ""}`,
      }),
    });
    if (!res.ok) { console.error("Resend error", res.status, await res.text()); return bad("send_failed", 502); }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Contact send failed", e);
    return bad("send_failed", 502);
  }
}
