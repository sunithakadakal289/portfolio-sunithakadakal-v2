"use client";

import { motion } from "framer-motion";
import { education, certifications } from "@/lib/data";
import HeadingUnderline from "./HeadingUnderline";

const eduEmoji = ["🎓", "📚", "🏫"];
const certEmoji = ["🥇", "🥈", "🏅", "🥉", "📜", "🏆"];

export default function Education() {
  return (
    <section id="education" className="relative border-t border-line py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="grid gap-16 md:grid-cols-2">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="eyebrow mb-4"
            >
              academic background
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-title mb-10 text-3xl font-extrabold text-paper md:text-4xl"
            >
              Education &amp; <span className="text-gradient">Certifications</span>
              <HeadingUnderline color="violet" />
            </motion.h2>

            <div className="space-y-6">
              {education.map((e, idx) => (
                <motion.div
                  key={e.degree}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: idx * 0.08 }}
                  className="flex gap-4 rounded-2xl border border-line bg-surface p-5"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface2 text-lg">
                    {eduEmoji[idx % eduEmoji.length]}
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-paper">
                      {e.degree}
                    </h3>
                    <p className="mt-1 text-xs text-mist">{e.school}</p>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-mist">
                      <span>{e.period}</span>
                      <span className="text-cyan">{e.detail}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="eyebrow mb-4"
            >
              certifications
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-title mb-10 text-3xl font-extrabold text-paper md:text-4xl"
            >
              <span className="text-gradient-amber">Credentials</span>.
              <HeadingUnderline color="amber" />
            </motion.h2>

            <div className="space-y-6">
              {certifications.map((c, idx) => (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ delay: idx * 0.08 }}
                  className="flex gap-4 rounded-2xl border border-line bg-surface p-5"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface2 text-lg">
                    {certEmoji[idx % certEmoji.length]}
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-paper">
                      {c.title}
                    </h3>
                    <p className="mt-1 text-xs text-mist">{c.org}</p>
                    <div className="mt-3 font-mono text-[11px] text-cyan">{c.date}</div>
                  </div>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-2xl border border-dashed border-line p-5 font-mono text-xs text-mist"
              >
                Currently exploring advanced Agentic AI &amp; RAG system design —
                more credentials in progress.
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
