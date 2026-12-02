"use client";

import { useState } from "react";
import { site, whatsappUrl } from "@/lib/site";
import { WhatsAppIcon } from "../shared/WhatsAppButton";
import { Mascot } from "../Mascot";

const BUDGETS = ["Under $500", "$500–$2,000", "$2,000+", "Not sure yet"];
const empty = { name: "", email: "", budget: "", subject: "", message: "" };
const field =
  "mt-1.5 w-full rounded-xl border border-line bg-bg px-4 py-3 text-fg placeholder:text-muted focus:border-accent focus:outline-none";

function validate(f: typeof empty) {
  const e: Partial<Record<keyof typeof empty, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Please enter a valid email, e.g. you@company.com.";
  if (f.subject.trim().length < 3) e.subject = "Please add a short subject.";
  if (f.message.trim().length < 10) e.message = "Please write at least 10 characters.";
  if (f.message.length > 1000) e.message = "Please keep it under 1000 characters.";
  return e;
}

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({});
  const [status, setStatus] = useState<{ state: "idle" | "sending" | "sent" | "error"; msg?: string }>({ state: "idle" });

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: undefined });
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length) return;
    setStatus({ state: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error);
      setForm(empty);
      setStatus({ state: "sent", msg: "Thanks, your message was sent. I'll reply to your email soon." });
    } catch (err) {
      setStatus({
        state: "error",
        msg: `${(err as Error).message || "Couldn't send your message."} You can also email ${site.links.email}.`,
      });
    }
  }

  const input = (name: keyof typeof empty, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={name} className="text-sm font-medium">{label}</label>
      <input
        id={name}
        name={name}
        value={form[name]}
        onChange={set}
        aria-invalid={!!errors[name]}
        aria-describedby={errors[name] ? `${name}-error` : undefined}
        className={field}
        {...props}
      />
      {errors[name] && <p id={`${name}-error`} className="mt-1 text-sm text-red-700 dark:text-red-400">{errors[name]}</p>}
    </div>
  );

  return (
    <section id="contact" className="wrap reveal py-16 md:py-24">
      <div className="grid gap-10 md:grid-cols-[2fr_3fr]">
        <div>
          <Mascot slug="hello" className="mascot mb-4 h-16 w-auto" />
          <p className="eyebrow">Contact</p>
          <h2 className="h2 mt-2">Hire a freelance Python backend developer</h2>
          <p className="mt-3 text-muted">
            Based in {site.city}, India and working IST (UTC+5:30), with overlap for UK/EU mornings. Tell me what you need built, fixed or maintained. Price is negotiable.
          </p>
          <p className="mt-6 text-sm">
            Email:{" "}
            <a href={`mailto:${site.links.email}`} className="font-medium text-accent-text hover:underline">
              {site.links.email}
            </a>
          </p>
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-black hover:brightness-95"
            >
              <WhatsAppIcon />
              Message me on WhatsApp
            </a>
          )}
        </div>

        <form onSubmit={submit} noValidate className="card space-y-5 p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            {input("name", "Name", { placeholder: "Your name", autoComplete: "name" })}
            {input("email", "Email", { type: "email", placeholder: "you@company.com", autoComplete: "email" })}
          </div>
          <div>
            <label htmlFor="budget" className="text-sm font-medium">
              Budget <span className="font-normal text-muted">(optional)</span>
            </label>
            <select id="budget" name="budget" value={form.budget} onChange={set} className={field}>
              <option value="">Select a range</option>
              {BUDGETS.map((b) => <option key={b}>{b}</option>)}
            </select>
          </div>
          {input("subject", "Subject", { placeholder: "What is this about?" })}
          <div>
            <div className="flex justify-between">
              <label htmlFor="message" className="text-sm font-medium">Message</label>
              <span className="text-xs text-muted">{form.message.length}/1000</span>
            </div>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={form.message}
              onChange={set}
              placeholder="Tell me about your project"
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? "message-error" : undefined}
              className={`${field} resize-y`}
            />
            {errors.message && <p id="message-error" className="mt-1 text-sm text-red-700 dark:text-red-400">{errors.message}</p>}
          </div>
          <button type="submit" disabled={status.state === "sending"} className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60">
            {status.state === "sending" ? "Sending…" : "Send message"}
          </button>
          {status.msg && (
            <p
              role={status.state === "error" ? "alert" : "status"}
              className={`rounded-xl p-3 text-sm ${
                status.state === "sent"
                  ? "bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                  : "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-300"
              }`}
            >
              {status.msg}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
