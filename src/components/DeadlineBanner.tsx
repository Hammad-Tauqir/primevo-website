"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarClock } from "lucide-react";

function nextTaxDeadline(now: Date) {
  // US individual filing deadline: April 15 (not adjusted for weekends/holidays).
  let d = new Date(now.getFullYear(), 3, 15, 23, 59, 59);
  if (now > d) d = new Date(now.getFullYear() + 1, 3, 15, 23, 59, 59);
  return d;
}

export default function DeadlineBanner() {
  const [info, setInfo] = useState<{ days: number; year: number } | null>(null);

  useEffect(() => {
    const now = new Date();
    const d = nextTaxDeadline(now);
    setInfo({ days: Math.ceil((d.getTime() - now.getTime()) / 86_400_000), year: d.getFullYear() });
  }, []);

  return (
    <div className="bg-gradient-to-r from-blue-700 to-sky-500 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 px-6 py-3 text-center text-sm sm:flex-row sm:gap-4">
        <span className="flex items-center gap-2 font-medium">
          <CalendarClock className="h-4 w-4" />
          {info ? (
            <>
              Tax deadline: April 15, {info.year} — <strong>{info.days} days left</strong>
            </>
          ) : (
            <>Tax season is coming — get ahead of the deadline</>
          )}
        </span>
        <Link href="/book?service=tax" className="rounded-full bg-white/20 px-4 py-1 font-semibold hover:bg-white/30">
          Reserve your spot →
        </Link>
      </div>
    </div>
  );
}
