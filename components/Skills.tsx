"use client";

import { motion } from "framer-motion";
import { skillGroups, tools } from "@/lib/data";
import HeadingUnderline from "./HeadingUnderline";

export default function Skills() {
  return (
    <section id="skills" className="relative border-t border-line py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow mb-4"
        >
          technical arsenal
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title mb-6 text-3xl font-extrabold text-paper md:text-4xl"
        >
          Skills <span className="text-gradient-amber">Overview</span>
          <HeadingUnderline color="amber" />
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mb-14 max-w-2xl text-sm text-fog md:text-base"
        >
          Core technologies from my resume — AI/ML, full stack, cloud, and data engineering.
        </motion.p>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, idx) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
              whileHover={{ y: -4 }}
              className="group bg-surface p-6 transition-colors hover:bg-surface2"
            >
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-sm font-semibold text-paper">
                  {group.title}
                </h3>
                <span className="font-mono text-[10px] text-cyan">{group.tag}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-mist transition-colors group-hover:border-cyan/30 group-hover:text-fog"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-10 overflow-hidden rounded-2xl border border-line bg-surface/60 py-4"
        >
          <div className="flex w-max animate-marquee gap-8">
            {[...tools, ...tools].map((t, i) => (
              <span key={i} className="whitespace-nowrap font-mono text-xs text-mist">
                {t} <span className="text-line">/</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
