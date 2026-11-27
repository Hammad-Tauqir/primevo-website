import Image from "next/image";
import Link from "next/link";

/** Client logo (extracted from the brand flyer). `light` = white version for dark backgrounds. */
export default function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  const suffix = light ? "-white" : "";
  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`} aria-label="Primevo Solutions — home">
      <Image src={`/brand/mark${suffix}.png`} alt="" width={579} height={522} priority className="h-10 w-auto" />
      <Image
        src={`/brand/wordmark${suffix}.png`}
        alt="Primevo Solutions"
        width={1305}
        height={264}
        priority
        className="h-8 w-auto"
      />
    </Link>
  );
}
