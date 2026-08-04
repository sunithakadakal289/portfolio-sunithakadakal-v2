"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, X, Send, Laptop2, Briefcase, Rocket, Phone } from "lucide-react";
import { profile } from "@/lib/data";

type Msg = { role: "bot" | "user"; text: string };

const QUICK = [
  { label: "Skills", icon: Laptop2, prompt: "What are your skills?" },
  { label: "Experience", icon: Briefcase, prompt: "Tell me about your work experience" },
  { label: "Projects", icon: Rocket, prompt: "What projects have you built?" },
  { label: "Contact", icon: Phone, prompt: "How can I contact you?" },
];

export default function ChatbotWidget() {
  const [open, setOpen] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "bot",
      text: `Hi! I'm ${profile.name.split(" ")[0]}'s assistant. Ask about her skills, GSK experience, projects, or contact info.`,
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setShowHint(true), 2200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((m) => [...m, { role: "user", text: trimmed }]);
    setInput("");
    setTyping(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      setMessages((m) => [...m, { role: "bot", text: data.reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "bot", text: "Hmm, I couldn't reach the server. Try again in a moment." },
      ]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-[80] flex flex-col items-end gap-3">
        <AnimatePresence>
          {showHint && !open && (
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              onClick={() => {
                setOpen(true);
                setShowHint(false);
              }}
              className="rounded-2xl border border-line bg-surface px-4 py-2.5 font-mono text-xs text-fog shadow-lg shadow-black/40 hover:border-cyan hover:text-cyan"
            >
              Click here to ask anything about {profile.name.split(" ")[0]}
            </motion.button>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setOpen((v) => !v)}
          whileHover={{ scale: 1.08, rotate: 4 }}
          whileTap={{ scale: 0.92 }}
          animate={{ y: open ? 0 : [0, -6, 0] }}
          transition={open ? { duration: 0.2 } : { repeat: Infinity, duration: 2.6, ease: "easeInOut" }}
          aria-label="Open chatbot"
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-amber to-cyan shadow-lg shadow-amber/30"
        >
          <motion.span
            className="absolute inset-0 rounded-full bg-amber/40"
            animate={{ scale: [1, 1.5], opacity: [0.6, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          />
          <motion.span
            className="absolute inset-0 rounded-full bg-cyan/30"
            animate={{ scale: [1, 1.8], opacity: [0.5, 0] }}
            transition={{ repeat: Infinity, duration: 2, delay: 0.7 }}
          />
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={22} className="text-ink" />
              </motion.span>
            ) : (
              <motion.span
                key="bot"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Bot size={24} className="text-ink" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            key="chat-backdrop"
            onClick={() => setOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[84] bg-ink/40 backdrop-blur-[2px] sm:hidden"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="fixed bottom-[5.5rem] right-4 z-[85] flex h-[min(70dvh,520px)] w-[92vw] max-w-sm flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl shadow-black/50 sm:bottom-24 sm:right-6"
          >
            <div className="flex items-center gap-3 border-b border-line bg-gradient-to-r from-surface2 to-surface px-5 py-4">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber to-cyan">
                <Bot size={18} className="text-ink" />
              </div>
              <div>
                <p className="font-display text-sm font-semibold text-paper">SK Assistant</p>
                <p className="flex items-center gap-1.5 font-mono text-[10px] text-mist">
                  <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" /> Online · Ready to help
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="ml-auto rounded-lg p-1.5 text-mist hover:bg-surface2 hover:text-paper focus-ring"
                aria-label="Close chat"
              >
                <X size={16} />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed ${
                      m.role === "user"
                        ? "rounded-br-sm bg-cyan text-ink"
                        : "rounded-bl-sm border border-line bg-surface2 text-fog"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm border border-line bg-surface2 px-4 py-3 w-fit">
                  {[0, 1, 2].map((i) => (
                    <motion.span
                      key={i}
                      className="h-1.5 w-1.5 rounded-full bg-mist"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ repeat: Infinity, duration: 1, delay: i * 0.15 }}
                    />
                  ))}
                </div>
              )}
            </div>

            {messages.length < 3 && (
              <div className="flex flex-wrap gap-2 border-t border-line px-4 py-3">
                {QUICK.map((q, i) => (
                  <motion.button
                    key={q.label}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                    whileHover={{ scale: 1.06, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => send(q.prompt)}
                    className="flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-[11px] text-mist hover:border-cyan hover:text-cyan"
                  >
                    <q.icon size={12} /> {q.label}
                  </motion.button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-line p-3"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything about Sunitha..."
                className="flex-1 rounded-xl border border-line bg-surface2 px-3.5 py-2.5 text-[13px] text-paper placeholder:text-mist focus:border-cyan focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber to-cyan text-ink transition-transform hover:scale-105 focus-ring"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
