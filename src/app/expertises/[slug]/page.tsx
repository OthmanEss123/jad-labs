import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/ui/PageHero";
import { Picto3D } from "@/components/art/Picto3D";
import { ContactCta } from "@/components/home/sections";
import { Icon } from "@/components/ui/Icon";
import { getService, services } from "@/content/services";
import { getProjects } from "@/lib/content";
import type { ProjectCategory } from "@/content/types";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

const categoryFor: Record<string, ProjectCategory> = {
  strategie: "Stratégie",
  branding: "Branding",
  digital: "Digital",
  contenus: "Contenus",
  performance: "Campagne",
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { title: s.name, description: s.description, alternates: { canonical: `/expertises/${s.slug}` } };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const related = getProjects().filter((p) => p.categories.includes(categoryFor[s.slug]));
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      <PageHero
        eyebrow="Expertise"
        title={s.name}
        lead={s.description}
        crumbs={[{ href: "/expertises", label: "Expertises" }, { label: s.name }]}
        aside={<Picto3D visual={s.visual} size="lg" />}
      >
        <div className="hero__actions">
          <Link href={`/contact?service=${encodeURIComponent(s.name)}`} className="btn">
            Parler de votre projet <Icon name="arrow" />
          </Link>
        </div>
      </PageHero>

      <section className="section section--ivory">
        <div className="container">
          <ul className="pillars">
            {s.pillars.map((p, i) => (
              <li key={p.title} data-reveal style={{ ["--reveal-i" as string]: i }}>
                <span className="pillars__n">{String(i + 1).padStart(2, "0")}</span>
                <h2>{p.title}</h2>
                <p className="muted">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--stone" aria-labelledby="deliverables-title">
        <div className="container split">
          <div className="section-head">
            <h2 id="deliverables-title">Ce que nous livrons</h2>
            <p className="lead">Chaque mission est cadrée selon vos objectifs ; la liste ci-dessous présente les livrables les plus fréquents.</p>
          </div>
          <ul className="check-list">
            {s.deliverables.map((d) => (
              <li key={d}>
                <Icon name="check" /> {d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {related.length ? (
        <section className="section section--ivory" aria-labelledby="related-title">
          <div className="container">
            <div className="section-head section-head--row">
              <h2 id="related-title">Projets associés</h2>
              <Link href={`/projets?categorie=${encodeURIComponent(categoryFor[s.slug])}`} className="link-arrow">
                Voir les projets {categoryFor[s.slug]} <Icon name="arrow" />
              </Link>
            </div>
            <ul className="related-list">
              {related.slice(0, 3).map((p) => (
                <li key={p.slug}>
                  <Link href={`/projets/${p.slug}`}>
                    <span className="display">{p.title}</span>
                    <span className="muted">{p.mission}</span>
                    {p.demo ? <span className="badge">Démo</span> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <nav className="section section--tight section--ivory" aria-label="Autres expertises">
        <div className="container">
          <h2 className="small-title">Autres expertises</h2>
          <ul className="other-services">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/expertises/${o.slug}`}>
                  {o.name} <Icon name="arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <ContactCta />
    </>
  );
}
