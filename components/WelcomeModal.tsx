"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { profile } from "@/lib/data";

export const VISITOR_KEY = "sk_visitor_name";

export default function WelcomeModal() {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");

  useEffect(() => {
    const seen = sessionStorage.getItem(VISITOR_KEY);
    if (!seen) {
      const t = setTimeout(() => setOpen(true), 600);
      return () => clearTimeout(t);
    }
  }, []);

  const finish = (value: string) => {
    sessionStorage.setItem(VISITOR_KEY, value);
    window.dispatchEvent(new CustomEvent("visitor-name", { detail: value }));
    setOpen(false);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-ink/85 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.94 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-violet/20"
          >
            <div className="relative overflow-hidden bg-gradient-to-r from-amber via-cyan to-violet px-7 py-6">
              <motion.div
                className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/20 blur-2xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 3 }}
              />
              <motion.div
                className="absolute -left-6 -bottom-10 h-24 w-24 rounded-full bg-white/10 blur-2xl"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ repeat: Infinity, duration: 3.6, delay: 0.4 }}
              />
              <div className="relative flex items-center gap-2 text-ink">
                <motion.span
                  className="inline-block text-xl"
                  animate={{ rotate: [0, 18, -12, 18, 0] }}
                  transition={{ repeat: Infinity, repeatDelay: 1.2, duration: 1.1 }}
                  style={{ transformOrigin: "70% 70%" }}
                >
                  👋
                </motion.span>
                <Sparkles size={18} className="animate-pulse" />
                <h2 className="font-accent text-xl font-bold">Welcome!</h2>
              </div>
            </div>

            <div className="p-7">
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.4 }}
                className="mb-1 font-display text-lg font-semibold text-paper"
              >
                Hi there!
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.4 }}
                className="mb-5 text-sm leading-relaxed text-fog"
              >
                You&apos;re visiting <span className="font-semibold text-paper">{profile.name}&apos;s Portfolio</span>.
                Mind sharing your name so {profile.name.split(" ")[0]} knows who stopped by?
              </motion.p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  finish(name.trim() || "Guest");
                }}
              >
                <input
                  autoFocus
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name..."
                  className="w-full rounded-xl border border-line bg-surface2 px-4 py-3 text-sm text-paper placeholder:text-mist focus:border-cyan focus:outline-none"
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber to-cyan px-6 py-3 font-mono text-sm font-semibold text-ink focus-ring"
                >
                  Continue
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ repeat: Infinity, duration: 1.2 }}
                    className="inline-flex"
                  >
                    <ArrowRight size={16} />
                  </motion.span>
                </motion.button>
              </form>

              <button
                onClick={() => finish("")}
                className="mt-4 w-full text-center font-mono text-xs text-mist transition-colors hover:text-cyan focus-ring"
              >
                Skip — continue anonymously
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
