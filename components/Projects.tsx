"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { projects } from "@/lib/data";
import ProjectCover from "./ProjectCover";
import ProjectModal from "./ProjectModal";
import HeadingUnderline from "./HeadingUnderline";

const FILTERS = ["All", "AI/ML", "Full Stack"] as const;

export default function Projects({ standalone = false }: { standalone?: boolean }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [active, setActive] = useState<(typeof projects)[number] | null>(null);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section
      id="projects"
      className={`relative ${standalone ? "pb-16 pt-0 md:pb-24" : "border-t border-line py-16 md:py-24"}`}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow mb-4"
        >
          projects
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title mb-6 text-3xl text-paper md:text-4xl"
        >
          Selected builds &amp; <span className="text-gradient">pipelines</span>.
          <HeadingUnderline color="cyan" />
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mb-12 flex flex-wrap gap-2"
        >
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all focus-ring ${
                filter === f
                  ? "border-cyan bg-cyan text-ink"
                  : "border-line text-mist hover:border-cyan/50 hover:text-cyan"
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((p, idx) => (
            <motion.article
              key={p.id}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: (idx % 2) * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-cyan/40 hover:shadow-lg hover:shadow-cyan/5"
            >
              {p.image ? (
                <div className="relative h-40 w-full overflow-hidden rounded-xl border border-line/60">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <ProjectCover from={p.cover.from} to={p.cover.to} icon={p.cover.icon} title={p.title} />
              )}

              <div className="mt-5 mb-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-lg font-semibold text-paper">
                    {p.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-mist">
                    {p.subtitle} {p.period && `· ${p.period}`}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <div className="font-display text-xl font-semibold text-cyan">
                    {p.metric}
                  </div>
                  <div className="font-mono text-[10px] text-mist">{p.metricLabel}</div>
                </div>
              </div>

              <p className="mb-4 text-sm leading-relaxed text-fog">{p.description}</p>

              <div className="mb-5 flex flex-wrap gap-2">
                {p.stack.slice(0, 4).map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-line px-3 py-1 font-mono text-[10px] text-mist"
                  >
                    {s}
                  </span>
                ))}
                {p.stack.length > 4 && (
                  <span className="rounded-full border border-line px-3 py-1 font-mono text-[10px] text-mist">
                    +{p.stack.length - 4}
                  </span>
                )}
              </div>

              <button
                onClick={() => setActive(p)}
                className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cyan transition-transform hover:translate-x-0.5 focus-ring"
              >
                View details <ArrowUpRight size={14} />
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
