import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectArt } from "@/components/art/ProjectArt";
import { ContactCta } from "@/components/home/sections";
import { DemoNote } from "@/components/ui/DemoBadge";
import { Icon } from "@/components/ui/Icon";
import { getArticle, getArticles } from "@/lib/content";
import { SITE_URL } from "@/lib/config";

export const dynamicParams = false;

export function generateStaticParams() {
  const list = getArticles();
  return list.length ? list.map((a) => ({ slug: a.slug })) : [{ slug: "aucun-article" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return { title: "Article introuvable" };
  return {
    title: a.title,
    description: a.excerpt,
    alternates: { canonical: `/insights/${a.slug}` },
    robots: a.demo ? { index: false, follow: false } : undefined,
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  const jsonLd =
    a.published && a.publishedAt
      ? {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.title,
          datePublished: a.publishedAt,
          publisher: { "@type": "Organization", name: "JadLabs", url: SITE_URL },
        }
      : null;
  return (
    <>
      <PageHero eyebrow={a.category} title={a.title} lead={a.excerpt} crumbs={[{ href: "/insights", label: "Insights" }, { label: a.title }]}>
        <p className="muted">
          {a.publishedAt ? <time dateTime={a.publishedAt}>{new Date(a.publishedAt).toLocaleDateString("fr-FR", { dateStyle: "long" })}</time> : "Non publié"}
          {a.readingMinutes ? ` · ${a.readingMinutes} min de lecture` : null}
        </p>
      </PageHero>
      <article className="section section--ivory">
        <div className="container--narrow article">
          <div className="article__art" aria-hidden="true">
            <ProjectArt variant={a.art} uid={`article-${a.slug}`} />
          </div>
          {a.demo ? <DemoNote>Article de démonstration — non publié, non daté, masqué en production.</DemoNote> : null}
          <div className="prose">
            {a.body.map((block, i) => (
              <section key={i}>
                {block.heading ? <h2>{block.heading}</h2> : null}
                {block.paragraphs.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </section>
            ))}
          </div>
          <Link href="/insights" className="link-arrow">
            <Icon name="arrowLeft" /> Tous les articles
          </Link>
        </div>
      </article>
      {jsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} /> : null}
      <ContactCta />
    </>
  );
}
