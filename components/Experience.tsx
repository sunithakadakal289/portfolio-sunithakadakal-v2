"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/data";
import HeadingUnderline from "./HeadingUnderline";

export default function Experience({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="experience"
      className={`relative ${standalone ? "pb-16 pt-0 md:pb-24" : "border-t border-line py-16 md:py-24"}`}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow mb-4"
        >
          experience
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title mb-16 text-3xl text-paper md:text-4xl"
        >
          Where the work <span className="text-gradient-violet">happened</span>.
          <HeadingUnderline color="violet" />
        </motion.h2>

        <div className="relative border-l border-line pl-8 md:pl-12">
          {experience.map((job, idx) => (
            <motion.div
              key={job.role + idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative mb-16 last:mb-0"
            >
              <span className="absolute -left-[41px] top-1.5 h-3 w-3 rounded-full border-2 border-cyan bg-ink md:-left-[57px]" />
              <div className="mb-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="font-display text-xl font-semibold text-paper">
                  {job.role}
                </h3>
                <span className="font-mono text-xs text-cyan">{job.company}</span>
              </div>
              <div className="mb-5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] uppercase tracking-wider text-mist">
                <span>{job.period}</span>
                <span>{job.location}</span>
              </div>
              <ul className="space-y-3">
                {job.points.map((pt, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-fog md:text-[15px]">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-violet-soft" />
                    {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
