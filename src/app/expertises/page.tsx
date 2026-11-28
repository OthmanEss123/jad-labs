import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Picto3D } from "@/components/art/Picto3D";
import { ContactCta, Process } from "@/components/home/sections";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/content/services";

export const metadata: Metadata = {
  title: "Expertises",
  description: "Stratégie & conseil, branding & identité, digital & web, contenus & social media, campagnes & performance.",
  alternates: { canonical: "/expertises" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Expertises"
        title={
          <>
            Une offre intégrée, <span className="hero__accent">de l’idée au déploiement</span>
          </>
        }
        lead="Cinq expertises complémentaires, pilotées par une même équipe, pour une communication cohérente et une transformation digitale maîtrisée."
        crumbs={[{ label: "Expertises" }]}
      />
      <section className="section section--ivory">
        <div className="container">
          <ol className="service-rows">
            {services.map((s, i) => (
              <li key={s.slug} className="service-row" data-reveal>
                <span className="service-row__n">{String(i + 1).padStart(2, "0")}</span>
                <Picto3D visual={s.visual} />
                <div className="service-row__copy">
                  <h2>
                    <Link href={`/expertises/${s.slug}`} className="stretched">
                      {s.name}
                    </Link>
                  </h2>
                  <p className="muted">{s.description}</p>
                </div>
                <ul className="service-row__list" aria-label={`Livrables ${s.name}`}>
                  {s.deliverables.slice(0, 4).map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <span className="service-row__arrow" aria-hidden="true">
                  <Icon name="arrow" />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <Process />
      <ContactCta />
    </>
  );
}
