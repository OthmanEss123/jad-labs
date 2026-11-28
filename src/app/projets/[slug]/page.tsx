import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { ContactCta } from "@/components/home/sections";
import { DemoBadge, DemoNote } from "@/components/ui/DemoBadge";
import { Icon } from "@/components/ui/Icon";
import { TrackView } from "@/components/projects/TrackView";
import { getNextProject, getProject, getProjects } from "@/lib/content";
import { t } from "@/lib/i18n";

export const dynamicParams = false;

export function generateStaticParams() {
  // At least one entry is required for a fully static build; an empty portfolio yields a 404 page.
  const list = getProjects();
  return list.length ? list.map((p) => ({ slug: p.slug })) : [{ slug: "aucun-projet" }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Projet introuvable" };
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: `/projets/${p.slug}` },
    openGraph: { title: `${p.title} — JadLabs`, description: p.excerpt, type: "article" },
    robots: p.demo ? { index: false, follow: false } : undefined,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = getNextProject(p.slug);

  return (
    <>
      <TrackView slug={p.slug} />
      <PageHero
        eyebrow={p.categories.join(" · ")}
        title={p.title}
        lead={p.excerpt}
        crumbs={[{ href: "/projets", label: "Réalisations" }, { label: p.title }]}
      >
        <dl className="facts">
          <div>
            <dt>Secteur</dt>
            <dd>{p.sector}</dd>
          </div>
          <div>
            <dt>Mission</dt>
            <dd>{p.mission}</dd>
          </div>
          {p.year ? (
            <div>
              <dt>Année</dt>
              <dd>{p.year}</dd>
            </div>
          ) : null}
          {p.client ? (
            <div>
              <dt>Client</dt>
              <dd>{p.client}</dd>
            </div>
          ) : null}
        </dl>
        {p.demo ? <DemoBadge light label="Projet de démonstration — non réalisé pour un client" /> : null}
      </PageHero>

      <div className="case-cover container">
        <ProjectMedia media={p.video ?? p.cover} uid={`cover-${p.slug}`} sizes="100vw" priority className="media case-cover__media" />
      </div>

      <section className="section section--ivory">
        <div className="container case-body">
          {p.context || p.objective ? (
            <div className="case-block">
              <h2 className="case-block__title">Contexte &amp; objectif</h2>
              <div className="case-block__text">
                {p.context ? <p>{p.context}</p> : null}
                {p.objective ? (
                  <p>
                    <strong>Objectif — </strong>
                    {p.objective}
                  </p>
                ) : null}
              </div>
            </div>
          ) : null}

          {p.approach?.length ? (
            <div className="case-block">
              <h2 className="case-block__title">Approche</h2>
              <ol className="case-steps">
                {p.approach.map((a, i) => (
                  <li key={a}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <p>{a}</p>
                  </li>
                ))}
              </ol>
            </div>
          ) : null}

          <div className="case-block">
            <h2 className="case-block__title">Livrables</h2>
            <ul className="pill-list">
              {p.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {p.media.length ? (
        <section className="section section--stone" aria-labelledby="gallery-title">
          <div className="container">
            <div className="section-head">
              <h2 id="gallery-title">Galerie</h2>
            </div>
            <ul className="gallery">
              {p.media.map((m, i) => (
                <li key={i} className={i === 0 ? "is-wide" : undefined}>
                  <figure>
                    <ProjectMedia media={m} uid={`gal-${p.slug}-${i}`} sizes="(max-width: 768px) 100vw, 60vw" />
                    {m.caption ? <figcaption>{m.caption}</figcaption> : null}
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section section--ink" aria-labelledby="results-title">
        <div className="container case-results">
          <div className="section-head">
            <h2 id="results-title">Résultats</h2>
          </div>
          {p.verifiedMetrics.length ? (
            <ul className="metrics">
              {p.verifiedMetrics.map((m) => (
                <li key={m.label}>
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                  <small>
                    Période : {m.period} · Source : {m.source}
                  </small>
                </li>
              ))}
            </ul>
          ) : (
            <p className="lead">{t.common.noMetrics}</p>
          )}
        </div>
      </section>

      <nav className="section section--ivory next-project" aria-label="Navigation entre projets">
        <div className="container next-project__inner">
          <Link href="/projets" className="link-arrow">
            <Icon name="arrowLeft" /> {t.common.backToProjects}
          </Link>
          {next ? (
            <Link href={`/projets/${next.slug}`} className="next-project__link">
              <span className="tag muted">Projet suivant</span>
              <span className="display">{next.title}</span>
              <Icon name="arrow" />
            </Link>
          ) : null}
        </div>
      </nav>
      {p.demo ? (
        <div className="container" style={{ paddingBottom: 48 }}>
          <DemoNote>Cette fiche illustre la structure d’une étude de cas. Elle n’est pas publiée en production.</DemoNote>
        </div>
      ) : null}
      <ContactCta />
    </>
  );
}
