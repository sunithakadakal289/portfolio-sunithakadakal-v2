"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download, ScanEye, Layers3, Cloud, ChartSpline, ArrowLeft } from "lucide-react";
import { profile } from "@/lib/data";
import HeadingUnderline from "./HeadingUnderline";

const badges = [
  { icon: ScanEye, label: "AI / Computer Vision" },
  { icon: Layers3, label: "Full Stack" },
  { icon: Cloud, label: "Azure & Databricks" },
  { icon: ChartSpline, label: "MLOps & Drift Monitoring" },
];

export default function About({ standalone = false }: { standalone?: boolean }) {
  return (
    <section
      id="about"
      className={`relative ${standalone ? "pb-16 pt-0 md:pb-24" : "border-t border-line py-4 md:py-4"}`}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        {standalone && (
          <motion.a
            href="/"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-10 inline-flex items-center gap-2 font-mono text-xs text-mist transition-colors hover:text-cyan focus-ring"
          >
            <ArrowLeft size={14} /> Back to home
          </motion.a>
        )}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow mb-4"
        >
          who am i?
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title mb-14 text-3xl font-extrabold text-paper md:text-4xl"
        >
          About <span className="text-gradient">Me</span>
          <HeadingUnderline color="cyan" />
        </motion.h2>

        <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-sm md:mx-0"
          >
            <div className="absolute -inset-3 rounded-[1.75rem] bg-gradient-to-br from-cyan/15 via-violet/10 to-amber/15 blur-xl" />
            <div className="relative overflow-hidden rounded-2xl border border-line bg-surface shadow-xl shadow-black/40">
              <Image
                src="/profile.jpg"
                alt={profile.name}
                width={900}
                height={1595}
                className="h-[440px] w-full object-cover object-[center_8%]"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-base leading-relaxed text-fog md:text-lg">
              <span className="font-bold text-paper">AI/ML Engineer</span> with enterprise experience
              building AI-powered pharmaceutical imaging platforms at{" "}
              <span className="font-bold text-cyan">GSK GCC</span>. Delivered{" "}
              <span className="font-bold text-paper">4 production model pipelines</span> — Rota,
              Rubella, Drift Detection, and CFU — improving segmentation accuracy to a{" "}
              <span className="font-bold text-amber">0.97 Dice score</span> and reaching{" "}
              <span className="font-bold text-amber">90% ensemble accuracy</span> on drift monitoring,
              all packaged and deployed on Azure ML and Databricks.
            </p>
            <p className="text-base leading-relaxed text-mist">
              I build production AI systems with{" "}
              <span className="font-semibold text-paper">PyTorch, FastAPI, and Azure</span> — from
              deep learning segmentation and drift detection to LLM-powered chat experiences — and
              pair that with modern frontend frameworks like{" "}
              <span className="font-semibold text-paper">React and Next.js</span> to ship
              end-to-end AI-powered applications, not just models in a notebook.
            </p>
            <p className="text-base leading-relaxed text-mist">
              Open to full-time roles in{" "}
              <span className="font-semibold text-paper">AI/ML Engineering</span> and{" "}
              <span className="font-semibold text-paper">Computer Vision Engineering</span>. I focus
              on reliable pipelines, clean APIs, and measurable impact.
            </p>

            <a
              href="/resume.pdf"
              download="Sunitha-Kadakal-Resume.pdf"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan to-violet px-6 py-3 font-mono text-sm font-bold text-ink transition-transform hover:scale-[1.03] focus-ring"
            >
              Download Resume
              <Download size={15} className="transition-transform group-hover:translate-y-0.5" />
            </a>

            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              {badges.map((b) => (
                <div
                  key={b.label}
                  className="flex items-center gap-2 rounded-xl border border-line bg-surface px-3 py-2.5"
                >
                  <b.icon size={15} className="shrink-0 text-cyan" />
                  <span className="font-mono text-[11px] font-semibold text-fog">{b.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
