"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

function nextTaxDeadline(now: Date) {
  // US individual filing deadline: April 15 (not adjusted for weekends/holidays).
  let d = new Date(now.getFullYear(), 3, 15, 23, 59, 59);
  if (now > d) d = new Date(now.getFullYear() + 1, 3, 15, 23, 59, 59);
  return d;
}

/** Slim announcement bar shown above the navbar on every page. */
export default function DeadlineBanner() {
  const [info, setInfo] = useState<{ days: number; year: number } | null>(null);

  useEffect(() => {
    const now = new Date();
    const d = nextTaxDeadline(now);
    setInfo({ days: Math.ceil((d.getTime() - now.getTime()) / 86_400_000), year: d.getFullYear() });
  }, []);

  return (
    <div className="relative overflow-hidden bg-navy-950 text-white">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-600/40 via-transparent to-cyan-500/30" />
      <Link
        href="/book?service=tax"
        className="group relative mx-auto flex max-w-7xl items-center justify-center gap-2 px-5 py-2.5 text-center text-[0.82rem] sm:text-sm"
      >
        <Sparkles className="hidden h-4 w-4 text-cyan-300 sm:block" />
        <span className="text-slate-300">
          {info ? (
            <>
              Tax deadline April 15, {info.year} —{" "}
              <span className="font-bold text-white">{info.days} days left.</span>
            </>
          ) : (
            <>Tax season is coming — get ahead of the deadline.</>
          )}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-cyan-300">
          Reserve your spot <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
        </span>
      </Link>
    </div>
  );
}
