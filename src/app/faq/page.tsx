import type { Metadata } from "next";
import { CircleHelp } from "lucide-react";
import Reveal from "@/components/Reveal";
import { CTASection, FAQList, PageHero } from "@/components/ui";
import { generalFaqs } from "@/data/content";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about our tax, bookkeeping, payroll, business and immigration services.",
};

export default function FAQPage() {
  const allFaqs = [...generalFaqs, ...services.flatMap((s) => s.faqs)];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const groups = [{ id: "general", title: "General", icon: CircleHelp, faqs: generalFaqs }, ...services.map((s) => ({ id: s.slug, title: s.title, icon: s.icon, faqs: s.faqs }))];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        crumbs={[{ label: "FAQ" }]}
        eyebrow="FAQ"
        title="Frequently asked"
        accent="questions."
        subtitle="Can’t find your answer? Contact us — we’re happy to help."
      />
      <section className="pb-24 pt-6">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-[260px_1fr]">
          <aside className="hidden lg:block">
            <nav className="sticky top-32 space-y-1 rounded-3xl bg-ice-50 p-3 ring-1 ring-ice-200">
              {groups.map((g) => (
                <a key={g.id} href={`#${g.id}`} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold text-navy-900 transition hover:bg-white hover:text-brand-500">
                  <g.icon className="h-4 w-4 text-brand-500" /> {g.title}
                </a>
              ))}
            </nav>
          </aside>
          <div className="space-y-14">
            {groups.map((g) => (
              <Reveal key={g.id} className="scroll-mt-32" as="div">
                <div id={g.id} className="scroll-mt-32">
                  <h2 className="mb-5 flex items-center gap-3 text-2xl font-extrabold text-navy-900">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ice-100 text-brand-500">
                      <g.icon className="h-5 w-5" />
                    </span>
                    {g.title}
                  </h2>
                  <FAQList items={g.faqs} />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Still have" accent="questions?" />
    </>
  );
}
