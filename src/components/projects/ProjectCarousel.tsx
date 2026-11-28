"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type KeyboardEvent } from "react";
import { ProjectMedia } from "./ProjectMedia";
import { DemoBadge } from "@/components/ui/DemoBadge";
import { Icon } from "@/components/ui/Icon";
import type { MediaItem, ProjectCategory } from "@/content/types";
import { t } from "@/lib/i18n";

export interface CarouselProject {
  slug: string;
  title: string;
  excerpt: string;
  categories: ProjectCategory[];
  cover: MediaItem;
  demo: boolean;
}

const subscribeMq = (cb: () => void) => {
  const mq = window.matchMedia("(min-width: 900px)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

export function ProjectCarousel({ projects }: { projects: CarouselProject[] }) {
  const desktop = useSyncExternalStore(
    subscribeMq,
    () => window.matchMedia("(min-width: 900px)").matches,
    () => true,
  );
  const categories = useMemo(() => Array.from(new Set(projects.flatMap((p) => p.categories))), [projects]);
  const [filter, setFilter] = useState<ProjectCategory | "Tous">("Tous");
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLUListElement>(null);
  const list = filter === "Tous" ? projects : projects.filter((p) => p.categories.includes(filter));
  const n = list.length;

  const go = useCallback((i: number) => setIndex(((i % n) + n) % n), [n]);

  const chooseFilter = (f: ProjectCategory | "Tous") => {
    setFilter(f);
    setIndex(0);
  };

  // Mobile: keep the active card in view inside the native scroll-snap track.
  useEffect(() => {
    if (desktop) return;
    const track = trackRef.current;
    const item = track?.children[index] as HTMLElement | undefined;
    if (track && item) track.scrollTo({ left: item.offsetLeft - track.offsetLeft, behavior: "smooth" });
  }, [index, desktop]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  const offsetOf = (i: number) => {
    let off = i - index;
    if (n > 2) {
      if (off > n / 2) off -= n;
      if (off < -n / 2) off += n;
    }
    return off;
  };

  return (
    <div className="pcar">
      {categories.length > 1 ? (
        <div className="chips" role="group" aria-label="Filtrer les projets par catégorie">
          {(["Tous", ...categories] as const).map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={filter === c} onClick={() => chooseFilter(c)}>
              {c}
            </button>
          ))}
        </div>
      ) : null}

      <div className="pcar__stage" role="region" aria-roledescription="carrousel" aria-label="Projets sélectionnés" onKeyDown={onKey}>
        <ul className="pcar__track" ref={trackRef}>
          {list.map((p, i) => {
            const off = offsetOf(i);
            const pos = off === 0 ? "center" : off === -1 ? "left" : off === 1 ? "right" : "hidden";
            const hiddenOnDesktop = desktop && pos === "hidden";
            return (
              <li
                key={p.slug}
                className={`pcar__item is-${pos}`}
                aria-roledescription="diapositive"
                aria-label={`${i + 1} sur ${n} : ${p.title}`}
                aria-hidden={hiddenOnDesktop || undefined}
              >
                <article className="pcard" inert={hiddenOnDesktop || (desktop && pos !== "center")}>
                  <div className="pcard__media">
                    <ProjectMedia media={p.cover} uid={`car-${p.slug}`} sizes="(max-width: 900px) 85vw, 50vw" />
                  </div>
                  <div className="pcard__body on-dark">
                    <p className="tag">{p.categories.join(" · ")}</p>
                    <h3 className="pcard__title display">{p.title}</h3>
                    <p className="pcard__excerpt">{p.excerpt}</p>
                    <div className="pcard__foot">
                      <Link href={`/projets/${p.slug}`} className="btn btn--ghost btn--sm">
                        {t.common.viewProject} <Icon name="arrow" />
                        <span className="sr-only"> : {p.title}</span>
                      </Link>
                      {p.demo ? <DemoBadge light /> : null}
                    </div>
                  </div>
                </article>
                {desktop && (pos === "left" || pos === "right") ? (
                  <button type="button" className="pcar__peek" onClick={() => go(i)} tabIndex={-1} aria-hidden="true" />
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>

      {n > 1 ? (
        <div className="pcar__controls">
          <button type="button" className="round-btn" onClick={() => go(index - 1)}>
            <Icon name="arrowLeft" />
            <span className="sr-only">{t.common.previous}</span>
          </button>
          <ol className="dots" aria-label="Choisir un projet">
            {list.map((p, i) => (
              <li key={p.slug}>
                <button type="button" className="dot" aria-current={i === index ? "true" : undefined} onClick={() => go(i)}>
                  <span className="sr-only">
                    Projet {i + 1} : {p.title}
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <button type="button" className="round-btn" onClick={() => go(index + 1)}>
            <Icon name="arrow" />
            <span className="sr-only">{t.common.next}</span>
          </button>
        </div>
      ) : null}
      <p className="sr-only" aria-live="polite">
        {n ? `Projet ${index + 1} sur ${n} : ${list[index]?.title}` : "Aucun projet dans cette catégorie."}
      </p>
    </div>
  );
}
