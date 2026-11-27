import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Accent } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-ice-50 to-white">
      <div className="bg-grid mask-radial absolute inset-0" />
      <div className="relative mx-auto flex min-h-[80vh] max-w-xl flex-col items-center justify-center px-6 pb-20 pt-36 text-center">
        <p className="text-8xl font-extrabold tracking-tight text-navy-900">
          4<Accent>0</Accent>4
        </p>
        <h1 className="mt-4 text-2xl font-extrabold text-navy-900">Page not found</h1>
        <p className="mt-2 text-slate-600">The page you are looking for doesn’t exist or has been moved.</p>
        <Link href="/" className="btn-primary mt-8">
          <ArrowLeft className="h-4 w-4" /> Back to home
        </Link>
      </div>
    </section>
  );
}
