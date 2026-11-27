import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CTASection, PageHero } from "@/components/ui";
import { posts } from "@/data/content";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Resources",
  description: "Tax tips, business guides and helpful articles from Primevo Solutions.",
};

export default function ResourcesPage() {
  const [featured, ...rest] = posts;
  return (
    <>
      <PageHero
        crumbs={[{ label: "Resources" }]}
        eyebrow="Resources"
        title="Tax tips &"
        accent="business guides."
        subtitle="Helpful, plain-English articles to keep you informed all year long."
      />
      <section className="pb-24 pt-6">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <Reveal>
            <Link href={`/resources/${featured.slug}`} className="group grid overflow-hidden rounded-[2rem] bg-white ring-1 ring-slate-200 transition hover:shadow-2xl hover:shadow-navy-900/10 lg:grid-cols-2">
              <div className="relative min-h-72 overflow-hidden">
                <Image src={featured.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-8 sm:p-12">
                <span className="w-fit rounded-full bg-ice-100 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand-500">Featured · {featured.category}</span>
                <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-navy-900 group-hover:text-brand-500 sm:text-4xl">{featured.title}</h2>
                <p className="mt-4 text-lg text-slate-600">{featured.excerpt}</p>
                <p className="mt-6 flex items-center gap-2 text-sm text-slate-500">
                  <Clock className="h-4 w-4" /> {formatDate(featured.date)} · {featured.readTime}
                </p>
              </div>
            </Link>
          </Reveal>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <Link href={`/resources/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-[2rem] bg-white ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy-900/10">
                  <div className="relative h-60 overflow-hidden">
                    <Image src={p.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand-500 backdrop-blur">{p.category}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h2 className="text-2xl font-extrabold tracking-tight text-navy-900 group-hover:text-brand-500">{p.title}</h2>
                    <p className="mt-3 flex-1 text-slate-600">{p.excerpt}</p>
                    <div className="mt-6 flex items-center justify-between text-sm text-slate-500">
                      <span>
                        {formatDate(p.date)} · {p.readTime}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ice-100 text-brand-500 transition group-hover:rotate-45 group-hover:bg-brand-500 group-hover:text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
