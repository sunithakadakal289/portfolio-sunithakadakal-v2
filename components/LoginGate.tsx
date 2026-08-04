"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Lock, User } from "lucide-react";
import Image from "next/image";
import { profile } from "@/lib/data";
import { VISITOR_KEY } from "./WelcomeModal";

export default function LoginGate({ onEnter }: { onEnter: () => void }) {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const enter = (value: string) => {
    sessionStorage.setItem(VISITOR_KEY, value);
    window.dispatchEvent(new CustomEvent("visitor-name", { detail: value }));
    onEnter();
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-ink p-4">
      {/* ambient background glow, matches the rest of the site's dark theme */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan/10 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-violet/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-sm rounded-2xl border border-line bg-surface p-7 shadow-2xl shadow-cyan/10"
      >
        {/* small profile photo */}
        <div className="mb-5 flex flex-col items-center text-center">
          <div className="relative mb-3 h-16 w-16 overflow-hidden rounded-full border-2 border-cyan/60 shadow-lg shadow-cyan/20">
            <Image
              src="/profile.jpg"
              alt={profile.name}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <h2 className="font-accent text-lg font-bold text-paper">Sign in to view portfolio</h2>
          <p className="mt-1 text-xs text-mist">{profile.name}&apos;s Portfolio</p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            enter(name.trim() || "Guest");
          }}
          className="space-y-3"
        >
          <div className="relative">
            <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mist" />
            <input
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl border border-line bg-surface2 py-3 pl-10 pr-4 text-sm text-paper placeholder:text-mist focus:border-cyan focus:outline-none"
            />
          </div>

          <div className="relative">
            <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mist" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (optional)"
              className="w-full rounded-xl border border-line bg-surface2 py-3 pl-10 pr-4 text-sm text-paper placeholder:text-mist focus:border-cyan focus:outline-none"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber to-cyan px-6 py-3 font-mono text-sm font-semibold text-ink focus-ring"
          >
            Enter Portfolio
            <ArrowRight size={16} />
          </motion.button>
        </form>

        <button
          onClick={() => enter("")}
          className="mt-4 w-full text-center font-mono text-xs text-mist transition-colors hover:text-cyan focus-ring"
        >
          Skip — continue as guest
        </button>
      </motion.div>
    </div>
  );
}
