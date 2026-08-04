"use client";

import { motion } from "framer-motion";

const GRADIENTS = {
  cyan: "from-cyan via-cyan-soft to-violet",
  amber: "from-amber via-amber to-cyan",
  violet: "from-violet via-violet-soft to-amber",
} as const;

export default function HeadingUnderline({
  color = "cyan",
  align = "left",
}: {
  color?: keyof typeof GRADIENTS;
  align?: "left" | "center";
}) {
  return (
    <motion.span
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: align === "center" ? "center" : "left" }}
      className={`block h-[3px] w-16 rounded-full bg-gradient-to-r ${GRADIENTS[color]} ${
        align === "center" ? "mx-auto mt-4" : "mt-4"
      }`}
    />
  );
}
