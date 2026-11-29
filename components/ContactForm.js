"use client";
import { useState } from "react";
import { site } from "@/content/site";

const MESSAGES = {
  name: "Please add your name.",
  email: "Please add a valid email address so I can reply.",
  phone: "Please add your WhatsApp number, for example +8801XXXXXXXXX.",
  message: "Please write a message (at least a few words).",
  rate_limited: "Too many messages in a short time. Please try again in a few minutes.",
};

export default function ContactForm() {
  const [state, setState] = useState("idle"); // idle | sending | sent | error | fallback
  const [error, setError] = useState("");
  const [reply, setReply] = useState("Email");
  const [sentVia, setSentVia] = useState("Email");

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const data = Object.fromEntries(f.entries());
    const name = String(data.name || "").trim(), email = String(data.email || "").trim(), message = String(data.message || "").trim();
    if (!name) { setError(MESSAGES.name); setState("error"); return; }
    if (!/^\S+@\S+\.\S+$/.test(email)) { setError(MESSAGES.email); setState("error"); return; }
    if (message.length < 5) { setError(MESSAGES.message); setState("error"); return; }
    setState("sending"); setError("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok) { setSentVia(reply); form.reset(); setReply("Email"); setState("sent"); return; }
      const { error: code } = await res.json().catch(() => ({}));
      if (MESSAGES[code]) { setError(MESSAGES[code]); setState("error"); return; }
      throw new Error(code || "failed");
    } catch {
      // Sending is not available (for example, not configured yet): fall back to the visitor's own email app.
      const body = `${message}\n\nTopic: ${data.topic}\nPreferred reply: ${data.reply}\n— ${name} (${email})`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(`Portfolio message from ${name}`)}&body=${encodeURIComponent(body)}`;
      setState("fallback");
    }
  };

  const field = "mt-2 w-full rounded-sm border border-line bg-surface px-4 py-3 text-[15px] outline-none focus:border-ink";
  const sending = state === "sending";
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div><label htmlFor="name" className="text-sm">Your name</label><input id="name" name="name" autoComplete="name" required maxLength={100} className={field} /></div>
      <div><label htmlFor="email" className="text-sm">Your email</label><input id="email" name="email" type="email" autoComplete="email" required maxLength={200} className={field} /></div>
      <div>
        <label htmlFor="topic" className="text-sm">What is this about?</label>
        <select id="topic" name="topic" defaultValue="UI/UX design role" className={field}>
          <option>UI/UX design role</option><option>Product management role</option><option>Developer role</option><option>Something else</option>
        </select>
      </div>
      <fieldset>
        <legend className="text-sm">How should I reply?</legend>
        <div className="mt-2 flex gap-6 text-[15px]">
          <label className="flex items-center gap-2"><input type="radio" name="reply" value="Email" checked={reply === "Email"} onChange={() => setReply("Email")} /> Email</label>
          <label className="flex items-center gap-2"><input type="radio" name="reply" value="WhatsApp" checked={reply === "WhatsApp"} onChange={() => setReply("WhatsApp")} /> WhatsApp</label>
        </div>
      </fieldset>
      {reply === "WhatsApp" && (
        <div><label htmlFor="phone" className="text-sm">Your WhatsApp number</label><input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+880 1XXX XXXXXX" maxLength={30} className={field} /></div>
      )}
      <div><label htmlFor="message" className="text-sm">Message</label><textarea id="message" name="message" rows={6} required maxLength={3000} className={field} /></div>
      {/* Spam trap: real visitors never see or fill this in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button type="submit" disabled={sending} className="rounded-full bg-ink px-6 py-3 text-[15px] font-medium text-bg transition hover:bg-accent disabled:opacity-60">{sending ? "Sending..." : "Send message"}</button>
      <p role="status" aria-live="polite" className="text-sm">
        {state === "error" && <span className="text-[#c0392b]">{error}</span>}
        {state === "sent" && <span>Thank you. Your message was sent, and I'll reply by {sentVia === "WhatsApp" ? "WhatsApp or email" : "email"} soon.</span>}
        {state === "fallback" && <span>Sending isn't available right now, so I opened your email app with the message ready. Nothing is sent until you press send there, or you can email <a className="link-u text-accent" href={`mailto:${site.email}`}>{site.email}</a> directly.</span>}
      </p>
      <p className="text-sm text-muted">Your message is emailed straight to me. I only use your details to reply.</p>
    </form>
  );
}
