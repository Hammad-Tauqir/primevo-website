import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CTASection } from "@/components/ui";
import { getPost, posts } from "@/data/content";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <section className="bg-navy-900">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <Link href="/resources" className="inline-flex items-center gap-1.5 text-sm text-sky-300 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> All resources
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-sky-300">{post.category}</p>
          <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-slate-400">
            {formatDate(post.date)} · {post.readTime}
          </p>
        </div>
      </section>
      <article className="prose-content mx-auto max-w-3xl px-6 py-16">
        {post.body.map((block, i) => (
          <div key={i}>
            {block.heading && <h2>{block.heading}</h2>}
            {block.paragraphs.map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </div>
        ))}
        <p className="mt-10 rounded-xl bg-ice-50 p-5 text-sm">
          This article is for general information only and is not tax, legal or financial advice. Contact us for advice
          about your specific situation.
        </p>
      </article>
      <CTASection />
    </>
  );
}
