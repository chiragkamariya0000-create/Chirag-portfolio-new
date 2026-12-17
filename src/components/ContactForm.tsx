"use client";

import { useState, type FormEvent } from "react";

// Sends straight to the inbox through FormSubmit; falls back to the visitor's mail app
export function ContactForm({ to }: { to: string }) {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const send = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setStatus("");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${to}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(new FormData(form)), _subject: "New message from portfolio", _captcha: "false", _template: "table" }),
      });
      const data = await res.json();
      if (!res.ok || String(data.success) !== "true") throw new Error(String(data.message ?? ""));
      form.reset();
      setStatus("Message sent. Thank you!");
    } catch (err) {
      const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
      const body = `${f.message}\n\n- ${f.name} (${f.email})`;
      setStatus("Could not send directly, so your mail app is opening with the message ready.");
      console.warn("Contact form:", err);
      window.location.href = `mailto:${to}?subject=${encodeURIComponent("Portfolio message from " + f.name)}&body=${encodeURIComponent(body)}`;
    }
    setSending(false);
  };

  return (
    <form id="contact-form" onSubmit={send} className="mgn-form">
      <span className="mgn-form-h">or leave a note here</span>
      <div className="mgn-form-row">
        <input name="name" required placeholder="Your name" aria-label="Your name" className="mgn-field" />
        <input name="email" type="email" required placeholder="Your email" aria-label="Your email" className="mgn-field" />
      </div>
      <textarea name="message" required rows={4} placeholder="Your message" aria-label="Your message" className="mgn-field" />
      <input name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button type="submit" disabled={sending} className="mgn-send">
        {sending ? "sending…" : "send it"}
      </button>
      <p role="status" className="mgn-muted" style={{ fontSize: 13, margin: 0 }}>{status}</p>
    </form>
  );
}
