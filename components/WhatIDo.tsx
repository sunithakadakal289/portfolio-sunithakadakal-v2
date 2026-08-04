"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Layers, Cloud } from "lucide-react";
import HeadingUnderline from "./HeadingUnderline";

const CARDS = [
  {
    icon: BrainCircuit,
    title: "AI / ML Engineering",
    description:
      "Designing and training deep learning models — segmentation (UNet++, FPN), drift detection with Vision Transformer embeddings, and Detectron2 + Keras pipelines — tuned for real pharmaceutical imaging data.",
    tags: ["PyTorch", "Vision Transformers", "Detectron2", "Keras"],
    from: "#4fd8e0",
  },
  {
    icon: Layers,
    title: "Full Stack AI Development",
    description:
      "Turning models into production APIs and usable products — FastAPI inference services, LLM & GenAI chat experiences, and React/Next.js front ends that make AI systems approachable end-to-end.",
    tags: ["FastAPI", "React", "Next.js", "LLMs & RAG"],
    from: "#8b7cf6",
  },
  {
    icon: Cloud,
    title: "Cloud & Azure Deployment",
    description:
      "Shipping and scaling models on Azure — packaging pipelines as Python wheels, deploying on Azure ML and Databricks, and running containerised parallel batch inference on Azure Kubernetes Service (AKS) with Blob Storage and Key Vault for secure, production-grade delivery.",
    tags: ["Azure ML", "AKS", "Databricks", "Azure Blob & Key Vault"],
    from: "#f0b45e",
  },
];

export default function WhatIDo() {
  return (
    <section className="relative border-t border-line py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="eyebrow mb-4"
        >
          what i do
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-title mb-4 text-3xl font-extrabold text-paper md:text-4xl"
        >
          My Core <span className="text-gradient">Expertise</span>
          <HeadingUnderline color="cyan" />
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="mb-14 max-w-2xl text-base text-fog"
        >
          Specialised in building production-ready AI systems, computer vision pipelines,
          and cloud infrastructure on Azure.
        </motion.p>

        <div className="grid gap-6 md:grid-cols-3">
          {CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-cyan/40"
            >
              <div
                className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
                style={{ background: `${card.from}22`, border: `1px solid ${card.from}44` }}
              >
                <card.icon size={22} color={card.from} strokeWidth={1.8} />
              </div>
              <h3 className="font-display text-lg font-bold text-paper">{card.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fog">{card.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {card.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-line bg-surface2 px-3 py-1 font-mono text-[11px] font-semibold text-mist"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
