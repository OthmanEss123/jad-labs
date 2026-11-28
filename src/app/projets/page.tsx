import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { PortfolioPending, ContactCta } from "@/components/home/sections";
import { DemoNote } from "@/components/ui/DemoBadge";
import { getProjectCategories, getProjects } from "@/lib/content";
import { DEMO_MODE } from "@/lib/config";

export const metadata: Metadata = {
  title: "Réalisations",
  description: "Projets et études de cas JadLabs : branding, digital, contenus, campagnes et stratégie.",
  alternates: { canonical: "/projets" },
};

export default function ProjectsPage() {
  const projects = getProjects();
  const grid = projects.map(({ slug, title, excerpt, categories, cover, demo, sector, mission, year }) => ({
    slug,
    title,
    excerpt,
    categories,
    cover,
    demo,
    sector,
    mission,
    year,
  }));
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Réalisations"
        lead="Identités, plateformes digitales, contenus et campagnes : une sélection de projets présentés avec leur contexte, notre approche et les livrables."
        crumbs={[{ label: "Réalisations" }]}
      />
      <section className="section section--ivory">
        <div className="container">
          {DEMO_MODE && projects.some((p) => p.demo) ? (
            <DemoNote>
              Les projets ci-dessous sont des démonstrations de format, non réalisées pour des clients. Ils sont masqués en production et
              seront remplacés par les études de cas validées.
            </DemoNote>
          ) : null}
          {projects.length ? (
            <ProjectGrid projects={grid} categories={getProjectCategories(projects)} />
          ) : (
            <PortfolioPending />
          )}
        </div>
      </section>
      <ContactCta />
    </>
  );
}
