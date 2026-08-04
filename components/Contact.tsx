"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, Github, Linkedin, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { profile } from "@/lib/data";
import { VISITOR_KEY } from "./WelcomeModal";
import HeadingUnderline from "./HeadingUnderline";

const links = [
  { icon: Mail, label: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
  { icon: Linkedin, label: profile.linkedin, href: profile.linkedinUrl },
  { icon: Github, label: profile.github, href: profile.githubUrl },
];

type Status = "idle" | "sending" | "sent" | "error";

export default function Contact({ standalone = false }: { standalone?: boolean }) {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const stored = sessionStorage.getItem(VISITOR_KEY);
    if (stored) setForm((f) => ({ ...f, name: stored }));
  }, []);

  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    form.subject || "Job Opportunity / Collaboration"
  )}&body=${encodeURIComponent(
    `${form.message}\n\n— ${form.name || "Someone"} (${form.email || "no email given"})`
  )}`;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus("error");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setStatus(data.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className={`relative ${standalone ? "pb-16 pt-0 md:pb-24" : "border-t border-line py-16 md:py-24"}`}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow mb-4"
        >
          contact
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title mb-6 max-w-2xl text-3xl text-paper md:text-5xl"
        >
          Let&apos;s build the next
          <span className="text-gradient-amber"> segmentation pipeline</span> together.
          <HeadingUnderline color="amber" />
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mb-12 flex items-center gap-2 font-mono text-sm text-mist"
        >
          <MapPin size={14} className="text-cyan" /> {profile.location} — open to
          AI/ML &amp; Computer Vision roles, remote or on-site.
        </motion.p>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-2 lg:self-start">
            {links.map((l, idx) => (
              <motion.a
                key={l.label}
                href={l.href}
                target={l.href.startsWith("http") ? "_blank" : undefined}
                rel={l.href.startsWith("http") ? "noreferrer" : undefined}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.06 }}
                whileHover={{ y: -2 }}
                className="group flex flex-col gap-3 bg-surface p-6 transition-colors hover:bg-surface2 focus-ring"
              >
                <l.icon size={18} className="text-cyan" />
                <span className="break-all font-mono text-xs text-fog group-hover:text-paper">
                  {l.label}
                </span>
              </motion.a>
            ))}
          </div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            onSubmit={onSubmit}
            className="rounded-2xl border border-line bg-surface p-6 md:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-1">
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-mist">
                  Your name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-line bg-surface2 px-4 py-2.5 text-sm text-paper placeholder:text-mist focus:border-cyan focus:outline-none"
                  placeholder="Jane Smith"
                />
              </div>
              <div className="sm:col-span-1">
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-mist">
                  Email address
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-lg border border-line bg-surface2 px-4 py-2.5 text-sm text-paper placeholder:text-mist focus:border-cyan focus:outline-none"
                  placeholder="jane@company.com"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-mist">
                  Subject
                </label>
                <input
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="w-full rounded-lg border border-line bg-surface2 px-4 py-2.5 text-sm text-paper placeholder:text-mist focus:border-cyan focus:outline-none"
                  placeholder="Job Opportunity / Collaboration"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-mist">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-lg border border-line bg-surface2 px-4 py-2.5 text-sm text-paper placeholder:text-mist focus:border-cyan focus:outline-none"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan to-violet px-6 py-3 font-mono text-sm font-semibold text-ink transition-transform hover:scale-[1.01] focus-ring disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send message"} <Send size={15} />
            </button>

            {status === "sent" && (
              <p className="mt-3 flex items-center gap-2 font-mono text-xs text-cyan">
                <CheckCircle2 size={14} /> Message received — thanks for reaching out!
              </p>
            )}
            {status === "error" && (
              <p className="mt-3 flex items-center gap-2 font-mono text-xs text-amber">
                <AlertCircle size={14} /> Fill in name, email &amp; message, or use the email app link below.
              </p>
            )}

            <a
              href={mailtoHref}
              className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-line py-2.5 font-mono text-xs text-mist transition-colors hover:border-cyan hover:text-cyan"
            >
              <Mail size={13} /> Or open in email app
            </a>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
