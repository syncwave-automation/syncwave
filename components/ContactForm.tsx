"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/lib/site";

const reasons = [
  { value: siteConfig.emails.general, label: "General inquiry" },
  { value: siteConfig.emails.sales, label: "Sales / purchase inquiry" },
  { value: siteConfig.emails.support, label: "Product support" },
];

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState<string>(reasons[0].value);
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Website inquiry from ${name || "a visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    window.location.href = `mailto:${reason}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={handleSubmit} className="glass-panel space-y-5 rounded-3xl p-8 sm:p-10">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="text-xs font-medium text-ink-2" htmlFor="name">
            Your name
          </label>
          <input
            id="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-2 w-full rounded-xl border border-ink-0/10 bg-ink-0/4 px-4 py-3 text-sm text-ink-0 outline-none placeholder:text-ink-3 focus:border-brand-500"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-ink-2" htmlFor="email">
            Your email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full rounded-xl border border-ink-0/10 bg-ink-0/4 px-4 py-3 text-sm text-ink-0 outline-none placeholder:text-ink-3 focus:border-brand-500"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label className="text-xs font-medium text-ink-2" htmlFor="reason">
          This is about
        </label>
        <select
          id="reason"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="mt-2 w-full rounded-xl border border-ink-0/10 bg-ink-0/4 px-4 py-3 text-sm text-ink-0 outline-none focus:border-brand-500"
        >
          {reasons.map((r) => (
            <option key={r.value} value={r.value} className="bg-white text-ink-0">
              {r.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-xs font-medium text-ink-2" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="mt-2 w-full rounded-xl border border-ink-0/10 bg-ink-0/4 px-4 py-3 text-sm text-ink-0 outline-none placeholder:text-ink-3 focus:border-brand-500"
          placeholder="Tell us what you're looking to automate..."
        />
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto">
        Send via email
      </button>
      <p className="text-xs leading-relaxed text-ink-3">
        This opens your email app with the message pre-filled, addressed to
        the right Syncwave team.
      </p>
    </form>
  );
}
