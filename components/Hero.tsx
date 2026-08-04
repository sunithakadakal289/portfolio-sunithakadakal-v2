"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ArrowDown, Github, Linkedin, Mail, Download } from "lucide-react";
import { profile, statsTop, achievementTicker } from "@/lib/data";

const ThreeBackground = dynamic(() => import("./ThreeBackground"), { ssr: false });

export default function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!headlineRef.current) return;
    const chars = headlineRef.current.querySelectorAll(".char");
    gsap.fromTo(
      chars,
      { yPercent: 120, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power4.out",
        stagger: 0.02,
        delay: 0.3,
      }
    );
  }, []);

  const splitText = (text: string) =>
    text.split("").map((c, i) => (
      <span key={i} className="inline-block overflow-hidden">
        <span className="char inline-block">{c === " " ? "\u00A0" : c}</span>
      </span>
    ));
  // Note: spaces stay as \u00A0 within a word's own span so the fade-in animation
  // holds together, but each *word* below is a separate inline-block with a real,
  // breakable space between them so the headline can wrap on narrow screens.

  return (
    <section id="top" className="relative flex min-h-screen flex-col items-center overflow-hidden pt-28 pb-10">
      <ThreeBackground />
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
      <div className="pointer-events-none absolute inset-0 bg-grid-fade" />
      <motion.div
        className="pointer-events-none absolute left-1/4 top-1/3 h-72 w-72 rounded-full bg-amber/10 blur-[100px]"
        animate={{ x: [0, 40, 0], y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute right-1/4 bottom-1/4 h-72 w-72 rounded-full bg-violet/10 blur-[100px]"
        animate={{ x: [0, -30, 0], y: [0, 30, 0] }}
        transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }}
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-16 px-6 md:px-10 lg:gap-20 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface/80 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" />
            Available for AI / ML &amp; Computer Vision roles
          </motion.p>

          <h1
            ref={headlineRef}
            className="flex max-w-4xl flex-wrap gap-x-[0.28em] font-accent text-[11vw] font-bold leading-[0.95] tracking-tight text-paper sm:text-6xl md:text-7xl"
          >
            <span className="inline-block">{splitText(profile.name.split(" ")[0])}</span>
            <span className="text-gradient inline-block">{splitText(profile.name.split(" ").slice(1).join(" "))}</span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <span className="rounded-full border border-violet/40 bg-violet/10 px-4 py-1.5 font-mono text-xs font-bold text-violet-soft">
              {profile.role}
            </span>
            <span className="font-mono text-xs font-medium text-mist">{profile.tagline}</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 0.7 }}
            className="mt-8 max-w-2xl text-base leading-relaxed text-fog md:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="rounded-full bg-gradient-to-r from-cyan to-violet px-6 py-3 font-mono text-sm font-medium text-ink transition-transform hover:scale-[1.03] focus-ring"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-line px-6 py-3 font-mono text-sm text-paper transition-colors hover:border-cyan hover:text-cyan focus-ring"
            >
              Get in touch
            </a>
            <a
              href="/resume.pdf"
              download="Sunitha-Kadakal-Resume.pdf"
              className="group flex items-center gap-2 rounded-full border border-amber/40 bg-amber/10 px-6 py-3 font-mono text-sm font-bold text-amber transition-colors hover:bg-amber hover:text-ink focus-ring"
            >
              <Download size={15} className="transition-transform group-hover:-translate-y-0.5" />
              Download resume
            </a>
            <div className="ml-1 flex items-center gap-3 text-mist">
              <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-cyan focus-ring" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="transition-colors hover:text-cyan focus-ring" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href={`mailto:${profile.email}`} className="transition-colors hover:text-cyan focus-ring" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto w-full max-w-[19rem] lg:mx-0 lg:mr-0 lg:justify-self-end"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-cyan/20 via-violet/10 to-amber/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-2xl shadow-black/50">
            <Image
              src="/profile.jpg"
              alt={profile.name}
              width={900}
              height={1595}
              priority
              className="h-[400px] w-full object-cover object-[center_8%] md:h-[450px]"
            />
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
            transition={{
              opacity: { delay: 1.3, duration: 0.6 },
              x: { delay: 1.3, duration: 0.6 },
              y: { delay: 1.9, duration: 3.2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute -right-4 top-8 rounded-xl border border-line bg-surface/95 px-4 py-2.5 shadow-lg shadow-black/40 backdrop-blur"
          >
            <p className="font-mono text-[11px] font-bold text-violet-soft">Vision &amp; GenAI ✦</p>
            <p className="font-mono text-[10px] font-medium text-mist">GSK GCC · Bengaluru</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
            transition={{
              opacity: { delay: 1.5, duration: 0.6 },
              x: { delay: 1.5, duration: 0.6 },
              y: { delay: 2.1, duration: 3.6, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute -left-4 bottom-8 rounded-xl border border-line bg-surface/95 px-4 py-2.5 shadow-lg shadow-black/40 backdrop-blur"
          >
            <p className="font-mono text-[11px] font-bold text-cyan">AI/ML Engineer 🚀</p>
            <p className="font-mono text-[10px] font-medium text-mist">0.97 Dice · 90% ensemble acc.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, rotate: [-4, 4, -4] }}
            transition={{
              opacity: { delay: 2.1, duration: 0.6 },
              scale: { delay: 2.1, duration: 0.6 },
              rotate: { delay: 2.5, duration: 4.5, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute -right-3 bottom-16 hidden rounded-full border border-amber/40 bg-amber/15 px-3.5 py-1.5 shadow-lg shadow-black/40 backdrop-blur sm:flex sm:items-center sm:gap-1.5"
          >
            <span className="text-sm">✨</span>
            <p className="font-mono text-[10px] font-bold text-amber">LLM & RAG</p>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.7 }}
        className="relative mx-auto mt-20 w-full max-w-6xl px-6 md:px-10"
      >
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
          {statsTop.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.9 + i * 0.06, duration: 0.5 }}
              whileHover={{ y: -3 }}
              className="bg-surface/90 px-5 py-6 text-center transition-colors hover:bg-surface2 sm:text-left"
            >
              <div className="font-accent text-2xl font-bold text-cyan md:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-mist">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface/60 py-3.5">
          <div className="flex w-max animate-marquee gap-10">
            {[...achievementTicker, ...achievementTicker].map((t, i) => (
              <span key={i} className="whitespace-nowrap font-mono text-xs text-fog">
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.a
        href="#experience"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 0.8 }}
        className="relative mx-auto mt-12 mb-4 flex w-fit items-center justify-center text-mist"
        aria-label="Scroll to Experience"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.a>
    </section>
  );
}
