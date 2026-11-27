import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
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
      <section className="relative overflow-hidden bg-gradient-to-b from-ice-50 to-white">
        <div className="bg-grid mask-radial absolute inset-0" />
        <div className="relative mx-auto max-w-3xl px-5 pb-12 pt-36 sm:px-6 sm:pt-40">
          <Link href="/resources" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-500 hover:underline">
            <ArrowLeft className="h-4 w-4" /> All resources
          </Link>
          <p className="mt-8 w-fit rounded-full bg-ice-100 px-3 py-1 text-xs font-bold uppercase tracking-widest text-brand-500">{post.category}</p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-navy-900 sm:text-5xl">{post.title}</h1>
          <p className="mt-5 flex items-center gap-2 text-slate-500">
            <Clock className="h-4 w-4" /> {formatDate(post.date)} · {post.readTime}
          </p>
        </div>
        <div className="relative mx-auto max-w-5xl px-5 sm:px-6">
          <div className="relative aspect-[16/8] overflow-hidden rounded-[2rem] shadow-2xl shadow-navy-900/15">
            <Image src={post.image} alt="" fill priority sizes="(min-width: 1024px) 1000px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>
      <article className="prose-content mx-auto max-w-3xl px-5 py-16 sm:px-6">
        {post.body.map((block, i) => (
          <div key={i}>
            {block.heading && <h2>{block.heading}</h2>}
            {block.paragraphs.map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </div>
        ))}
        <p className="mt-10 rounded-2xl bg-ice-50 p-5 text-sm ring-1 ring-ice-200">
          This article is for general information only and is not tax, legal or financial advice. Contact us for advice
          about your specific situation.
        </p>
      </article>
      <CTASection />
    </>
  );
}
