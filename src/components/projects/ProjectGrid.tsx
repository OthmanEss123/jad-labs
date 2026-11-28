"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ProjectMedia } from "./ProjectMedia";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { Icon } from "@/components/ui/Icon";
import type { CarouselProject } from "./ProjectCarousel";
import type { ProjectCategory } from "@/content/types";

export interface GridProject extends CarouselProject {
  sector: string;
  mission: string;
  year?: number;
}

/** Filterable portfolio grid; the filter is reflected in ?categorie= (shareable, back-button friendly). */
export function ProjectGrid({ projects, categories }: { projects: GridProject[]; categories: ProjectCategory[] }) {
  // Full grid is prerendered; the ?categorie= filter is applied after hydration.
  const [active, setActive] = useState<ProjectCategory | null>(null);
  useEffect(() => {
    const sync = () => {
      const raw = new URLSearchParams(window.location.search).get("categorie");
      setActive((categories as string[]).includes(raw ?? "") ? (raw as ProjectCategory) : null);
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [categories]);
  const list = active ? projects.filter((p) => p.categories.includes(active)) : projects;

  const select = (c: ProjectCategory | null) => {
    setActive(c);
    const url = new URL(window.location.href);
    if (c) url.searchParams.set("categorie", c);
    else url.searchParams.delete("categorie");
    window.history.replaceState(window.history.state, "", url);
  };

  return (
    <>
      <div className="chips" role="group" aria-label="Filtrer par catégorie">
        <button type="button" className="chip" aria-pressed={!active} onClick={() => select(null)}>
          Tous <span className="chip__count">{projects.length}</span>
        </button>
        {categories.map((c) => (
          <button key={c} type="button" className="chip" aria-pressed={active === c} onClick={() => select(c)}>
            {c} <span className="chip__count">{projects.filter((p) => p.categories.includes(c)).length}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {list.length} projet{list.length > 1 ? "s" : ""} affiché{list.length > 1 ? "s" : ""}
      </p>
      <ul className="project-grid">
        {list.map((p, i) => (
          <li key={p.slug} className={i % 5 === 0 ? "is-wide" : undefined}>
            <article className="pgrid-card">
              <div className="pgrid-card__media">
                <ProjectMedia media={p.cover} uid={`grid-${p.slug}`} sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
              <div className="pgrid-card__body">
                <p className="tag accent">{p.categories.join(" · ")}</p>
                <h2 className="pgrid-card__title">
                  <Link href={`/projets/${p.slug}`} className="stretched">
                    {p.title}
                  </Link>
                </h2>
                <p className="muted">{p.excerpt}</p>
                <p className="pgrid-card__meta">
                  <span>{p.sector}</span>
                  <span>{p.mission}</span>
                  {p.year ? <span>{p.year}</span> : null}
                  {p.demo ? <DemoBadge /> : null}
                </p>
              </div>
              <span className="pgrid-card__arrow" aria-hidden="true">
                <Icon name="arrow" />
              </span>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
