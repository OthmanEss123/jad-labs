import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ContactCta } from "@/components/home/sections";
import { LabExperiment } from "@/components/home/LabExperiment";
import { Icon, type IconName } from "@/components/ui/Icon";
import { labThemes } from "@/content/agency";

export const metadata: Metadata = {
  title: "Le Lab",
  description: "Le Lab JadLabs : IA créative, expériences digitales immersives, nouveaux formats et veille.",
  alternates: { canonical: "/le-lab" },
};

export default function LabPage() {
  return (
    <>
      <PageHero
        eyebrow="Le Lab"
        title={
          <>
            Explorer <span className="hero__accent">les formats de demain</span>
          </>
        }
        lead="Notre espace d’exploration : nous testons les nouveaux usages et les technologies émergentes avant de les proposer à nos clients."
        crumbs={[{ label: "Le Lab" }]}
      />
      <section className="section section--ink" aria-labelledby="exp-title">
        <div className="container lab-page__grid">
          <div className="section-head">
            <p className="tag accent">Exploration 01 — direction artistique</p>
            <h2 id="exp-title">Le digital sous un autre angle.</h2>
            <p className="lead">
              Une recherche visuelle autour de l’identité digitale : des matériaux crédibles, une lumière naturelle et une composition précise.
              Ce concept est créé avec l’IA et présenté sous forme d’image fixe.
            </p>
          </div>
          <LabExperiment />
        </div>
      </section>
      <section className="section section--ivory" aria-labelledby="axes-title">
        <div className="container">
          <div className="section-head">
            <h2 id="axes-title">Nos axes d’exploration</h2>
            <p className="lead">Les prochaines expériences seront publiées ici au fur et à mesure de leur disponibilité.</p>
          </div>
          <ul className="axes">
            {labThemes.map((l, i) => (
              <li key={l.title} data-reveal style={{ ["--reveal-i" as string]: i }}>
                <Icon name={l.icon as IconName} />
                <h3>{l.title}</h3>
                <p className="muted">{l.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactCta />
    </>
  );
}
