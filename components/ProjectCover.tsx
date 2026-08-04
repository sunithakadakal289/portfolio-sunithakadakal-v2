"use client";

import { Scan, Activity, Grid3x3, Target, Eye, Sparkles } from "lucide-react";

const ICONS = {
  scan: Scan,
  activity: Activity,
  grid: Grid3x3,
  target: Target,
  eye: Eye,
} as const;

export default function ProjectCover({
  from,
  to,
  icon,
  title,
}: {
  from: string;
  to: string;
  icon: keyof typeof ICONS;
  title: string;
}) {
  const Icon = ICONS[icon] ?? Sparkles;
  const gid = `grad-${icon}-${from.replace("#", "")}`;

  return (
    <div className="relative h-40 w-full overflow-hidden rounded-xl border border-line/60">
      <svg viewBox="0 0 400 160" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={from} stopOpacity="0.9" />
            <stop offset="100%" stopColor={to} stopOpacity="0.55" />
          </linearGradient>
          <pattern id={`dots-${gid}`} width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.2" fill="#050912" opacity="0.25" />
          </pattern>
        </defs>
        <rect width="400" height="160" fill="#0a0f1e" />
        <rect width="400" height="160" fill={`url(#${gid})`} opacity="0.35" />
        <rect width="400" height="160" fill={`url(#dots-${gid})`} />
        <circle cx="70" cy="40" r="70" fill={from} opacity="0.18" className="animate-pulse" />
        <circle cx="340" cy="130" r="90" fill={to} opacity="0.16" />
        <g stroke={from} strokeOpacity="0.35" strokeWidth="1">
          <line x1="0" y1="40" x2="400" y2="40" />
          <line x1="0" y1="120" x2="400" y2="120" />
          <line x1="130" y1="0" x2="130" y2="160" />
          <line x1="290" y1="0" x2="290" y2="160" />
        </g>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 backdrop-blur-sm"
          style={{ background: `linear-gradient(135deg, ${from}33, ${to}33)` }}
        >
          <Icon size={26} color={from} strokeWidth={1.6} />
        </div>
      </div>
      <span className="absolute bottom-2 right-3 select-none font-display text-[11px] uppercase tracking-widest text-paper/30">
        {title.slice(0, 3)}
      </span>
    </div>
  );
}
