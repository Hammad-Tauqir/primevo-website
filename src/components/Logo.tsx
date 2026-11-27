import Link from "next/link";

// TODO: replace this SVG mark with the client's real logo file (e.g. /public/logo.svg).
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Primevo Solutions home">
      <svg viewBox="0 0 40 40" className="h-10 w-10 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#0a1a4a" />
            <stop offset="0.55" stopColor="#1d4ed8" />
            <stop offset="1" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <path
          d="M8 4h15a10 10 0 0 1 2.6 19.66L33 36h-8.6l-6.3-11.6H15V36H8V4Zm7 6.5v8h7.5a4 4 0 0 0 0-8H15Z"
          fill="url(#logo-g)"
        />
      </svg>
      <span className="leading-none">
        <span className={`block text-xl font-extrabold tracking-wide ${light ? "text-white" : "text-navy-900"}`}>
          PRIMEVO
        </span>
        <span className={`block text-[0.6rem] font-semibold tracking-[0.42em] ${light ? "text-sky-300" : "text-blue-600"}`}>
          SOLUTIONS
        </span>
      </span>
    </Link>
  );
}
