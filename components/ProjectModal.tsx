"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, ExternalLink } from "lucide-react";
import Image from "next/image";
import ProjectCover from "./ProjectCover";
import type { projects } from "@/lib/data";

type Project = (typeof projects)[number];

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-ink/80 backdrop-blur-md"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="relative max-h-[86vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-surface shadow-2xl shadow-cyan/10"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 rounded-full border border-line bg-ink/60 p-2 text-mist backdrop-blur transition-colors hover:border-cyan hover:text-cyan focus-ring"
            >
              <X size={16} />
            </button>

            <div className="p-6 pb-2">
              {project.image ? (
                <div className="relative h-56 w-full overflow-hidden rounded-xl border border-line/60">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <ProjectCover from={project.cover.from} to={project.cover.to} icon={project.cover.icon} title={project.title} />
              )}
            </div>

            <div className="px-7 pb-8 pt-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-mist">
                {project.subtitle} {project.period && `· ${project.period}`}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-paper md:text-3xl">
                {project.title}
              </h3>

              <div className="mt-4 flex items-center gap-3 rounded-xl border border-line bg-surface2 px-4 py-3">
                <div className="font-display text-2xl font-semibold text-cyan">{project.metric}</div>
                <div className="font-mono text-[11px] text-mist">{project.metricLabel}</div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-fog">{project.description}</p>

              <h4 className="mt-6 mb-3 font-mono text-xs uppercase tracking-wider text-violet-soft">
                What I built
              </h4>
              <ul className="space-y-2.5">
                {project.details.map((d, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    className="flex gap-3 text-sm leading-relaxed text-fog"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan" />
                    {d}
                  </motion.li>
                ))}
              </ul>

              <h4 className="mt-6 mb-3 font-mono text-xs uppercase tracking-wider text-violet-soft">
                Tech stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-line bg-surface2 px-3 py-1 font-mono text-[11px] text-mist"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                onClick={onClose}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-violet px-6 py-3 font-mono text-sm font-medium text-ink transition-transform hover:scale-[1.03] focus-ring"
              >
                Discuss this project <ExternalLink size={14} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
