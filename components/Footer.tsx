import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 font-mono text-xs text-mist md:flex-row md:px-10">
        <span>© {new Date().getFullYear()} {profile.name}. Built with Next.js &amp; Three.js.</span>
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-blink" /> status: shipping
        </span>
      </div>
    </footer>
  );
}
