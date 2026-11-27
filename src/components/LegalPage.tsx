import { PageHero } from "./ui";

export default function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
}) {
  return (
    <>
      <PageHero title={title} subtitle={`Last updated: ${updated}`} />
      <article className="prose-content mx-auto max-w-3xl px-6 py-16">
        <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
          Placeholder text — have this page reviewed by the business owner or an attorney before publishing.
        </p>
        {sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>
        ))}
      </article>
    </>
  );
}
