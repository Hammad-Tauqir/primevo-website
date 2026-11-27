import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { CTASection, PageHero } from "@/components/ui";
import { posts } from "@/data/content";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Resources",
  description: "Tax tips, business guides and helpful articles from Primevo Solutions.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero eyebrow="Resources" title="Tax tips & business guides" subtitle="Helpful articles to keep you informed all year long." />
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Link
              key={p.slug}
              href={`/resources/${p.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="flex h-44 items-center justify-center bg-gradient-to-br from-navy-900 to-blue-600">
                <BookOpen className="h-14 w-14 text-white/80" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">{p.category}</p>
                <h2 className="mt-2 text-xl font-bold text-navy-900 group-hover:text-blue-700">{p.title}</h2>
                <p className="mt-2 flex-1 text-slate-600">{p.excerpt}</p>
                <div className="mt-5 flex items-center justify-between text-sm text-slate-500">
                  <span>
                    {formatDate(p.date)} · {p.readTime}
                  </span>
                  <ArrowRight className="h-4 w-4 text-blue-600 transition group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
