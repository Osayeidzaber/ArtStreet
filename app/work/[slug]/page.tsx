import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { projects } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/work/${p.slug}` } } : {};
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i === -1) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <article className="mx-auto max-w-7xl px-5 pb-24 pt-36 md:px-8 md:pt-44">
      <Link href="/work" className="label inline-flex items-center gap-2 hover:text-accent">
        <ArrowLeft size={14} /> All work
      </Link>
      <h1 className="display mt-8 text-4xl md:text-7xl">{p.title}</h1>
      <p className="mt-6 max-w-2xl text-lg text-muted">{p.summary}</p>
      <dl className="mt-12 grid gap-6 border-y border-line py-8 text-sm sm:grid-cols-4">
        <div><dt className="label">Client</dt><dd className="mt-2">{p.client}</dd></div>
        <div><dt className="label">Year</dt><dd className="mt-2">{p.year}</dd></div>
        <div><dt className="label">Services</dt><dd className="mt-2">{p.services.join(", ")}</dd></div>
        <div><dt className="label">Stack</dt><dd className="mt-2 flex flex-wrap gap-2">{p.stack.map((s) => <Badge key={s}>{s}</Badge>)}</dd></div>
      </dl>
      <div className="relative mt-12 aspect-[16/9] overflow-hidden rounded-2xl border border-line">
        <Image src={p.image} alt={p.title} fill priority sizes="100vw" className="object-cover" />
      </div>
      <div className="mt-20 grid gap-16 md:grid-cols-2">
        <section><h2 className="label">The challenge</h2><p className="mt-4 text-xl leading-relaxed">{p.challenge}</p></section>
        <section><h2 className="label">What we did</h2><p className="mt-4 text-xl leading-relaxed">{p.solution}</p></section>
      </div>
      <div className="mt-20 grid gap-10 sm:grid-cols-3">
        {p.results.map((r) => (
          <div key={r.label} className="border-t border-line pt-6">
            <p className="display text-4xl text-accent">{r.value}</p>
            <p className="label mt-3">{r.label}</p>
          </div>
        ))}
      </div>
      {p.url && (
        <div className="mt-16">
          <ButtonLink href={p.url} target="_blank" rel="noopener noreferrer" variant="outline">
            Visit site <ArrowUpRight size={16} />
          </ButtonLink>
        </div>
      )}
      <Link href={`/work/${next.slug}`} className="group mt-24 block border-t border-line pt-10">
        <p className="label">Next project</p>
        <p className="display mt-4 text-3xl transition-colors group-hover:text-accent md:text-6xl">{next.title} →</p>
      </Link>
    </article>
  );
}
