"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, Sparkles, CheckCircle2 } from "lucide-react";
import HeadingUnderline from "./HeadingUnderline";

export default function Feedback() {
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [ratingsCount, setRatingsCount] = useState(29);
  const [avg, setAvg] = useState(5.0);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    const nextCount = ratingsCount + 1;
    const nextAvg = (avg * ratingsCount + rating) / nextCount;
    setAvg(nextAvg);
    setRatingsCount(nextCount);
    setSubmitted(true);
  };

  return (
    <section className="relative border-t border-line py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-6 md:px-10">
        <div className="mb-10 flex flex-wrap items-start justify-between gap-6">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="eyebrow mb-4"
            >
              your feedback
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="section-title mb-3 text-3xl font-extrabold text-paper md:text-4xl"
            >
              Rate This <span className="text-gradient-violet">Portfolio</span>
              <HeadingUnderline color="violet" />
            </motion.h2>
            <p className="max-w-md text-sm text-fog">
              How was your experience? Your rating helps me improve — thanks for stopping by.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center rounded-2xl border border-line bg-surface px-6 py-4 text-center"
          >
            <span className="font-display text-3xl font-extrabold text-amber">{avg.toFixed(1)}</span>
            <div className="mt-1 flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={14} className="fill-amber text-amber" />
              ))}
            </div>
            <span className="mt-1 font-mono text-[11px] font-medium text-mist">{ratingsCount} ratings</span>
          </motion.div>
        </div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="rounded-2xl border border-line bg-surface p-6 md:p-8"
        >
          {submitted ? (
            <div className="flex flex-col items-center gap-3 py-10 text-center">
              <CheckCircle2 className="text-cyan" size={36} />
              <p className="font-display text-lg font-bold text-paper">Thanks for the feedback!</p>
              <p className="text-sm text-mist">Glad you stopped by — appreciate you taking the time.</p>
            </div>
          ) : (
            <>
              <div className="mb-6 rounded-xl border border-line bg-surface2 py-8 text-center">
                <p className="eyebrow mb-5 justify-center text-mist">tap to rate</p>
                <div className="flex items-center justify-center gap-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <button
                      type="button"
                      key={i}
                      onMouseEnter={() => setHovered(i)}
                      onMouseLeave={() => setHovered(0)}
                      onClick={() => setRating(i)}
                      aria-label={`Rate ${i} star${i > 1 ? "s" : ""}`}
                      className="transition-transform hover:scale-110 focus-ring"
                    >
                      <Star
                        size={32}
                        className={
                          (hovered || rating) >= i
                            ? "fill-amber text-amber"
                            : "fill-transparent text-line"
                        }
                      />
                    </button>
                  ))}
                </div>
                <p className="mt-4 font-mono text-xs font-semibold text-amber">
                  {rating > 0 ? `You rated ${rating} / 5` : "Select 1–5 stars"}
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-wider text-mist">
                    Your name (optional)
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Smith"
                    className="w-full rounded-xl border border-line bg-surface2 px-4 py-3 text-sm text-paper placeholder:text-mist/60 focus:border-cyan focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-2 block font-mono text-[11px] font-semibold uppercase tracking-wider text-mist">
                    Short comment (optional)
                  </label>
                  <input
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="What did you like about this portfolio?"
                    className="w-full rounded-xl border border-line bg-surface2 px-4 py-3 text-sm text-paper placeholder:text-mist/60 focus:border-cyan focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={rating === 0}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan to-violet px-6 py-3.5 font-mono text-sm font-bold text-ink transition-transform hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-40 focus-ring"
              >
                Submit Rating <Sparkles size={15} />
              </button>
            </>
          )}
        </motion.form>
      </div>
    </section>
  );
}
