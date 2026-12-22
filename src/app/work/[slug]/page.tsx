import type { Metadata, ResolvingMetadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { projects } from "@/data/site";
import { CaseContent } from "@/components/CaseContent";
import { World } from "@/components/World";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }, parent: ResolvingMetadata): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};

  const path = `/work/${p.slug}`;
  const share = { title: `${p.name} · case study`, description: p.hook };
  const { openGraph, twitter } = await parent;
  return {
    title: `${p.name} case study`,
    description: `${p.hook} ${p.line}`,
    alternates: { canonical: path },
    openGraph: {
      ...share,
      url: path,
      images: openGraph?.images,
    },
    twitter: { card: "summary_large_image", ...share, images: twitter?.images },
  };
}

/** The same case study as the sheet on the home page, as its own shareable page. */
export default function CaseStudyPage({ params }: { params: Params }) {
  return (
    <main id="main" className="casepage" tabIndex={-1}>
      <Suspense fallback={null}>
        <CaseStudy params={params} />
      </Suspense>
    </main>
  );
}

async function CaseStudy({ params }: { params: Params }) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index === -1) notFound();
  const p = projects[index];
  const n = projects[(index + 1) % projects.length];
  return (
    <div className="casepage-content" key={p.slug}>
      <World fixed={p.slug} />
      <div className="wrap"><Link className="btn back" href={`/#p-${p.slug}`}>← All work</Link></div>
      <CaseContent p={p} index={index} root={null}
        next={<Link className="nextf" href={`/work/${n.slug}`}><small>Next case</small><span>{n.name} →</span></Link>} />
    </div>
  );
}
