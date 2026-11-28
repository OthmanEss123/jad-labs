import Link from "next/link";
import type { ReactNode } from "react";

export interface Crumb {
  href?: string;
  label: string;
}

/** Inner-page header band (ink), with breadcrumb + BreadcrumbList JSON-LD. */
export function PageHero({
  eyebrow,
  title,
  lead,
  crumbs = [],
  children,
  aside,
}: {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
}) {
  const all: Crumb[] = [{ href: "/", label: "Accueil" }, ...crumbs];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, ...(c.href ? { item: c.href } : {}) })),
  };
  return (
    <section className="page-hero on-dark">
      <div className="container page-hero__grid">
        <div className="page-hero__copy">
          <nav aria-label="Fil d’Ariane" className="breadcrumb">
            <ol>
              {all.map((c, i) => (
                <li key={`${c.label}-${i}`}>
                  {c.href && i < all.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
                </li>
              ))}
            </ol>
          </nav>
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1>{title}</h1>
          {lead ? <p className="lead">{lead}</p> : null}
          {children}
        </div>
        {aside ? <div className="page-hero__aside">{aside}</div> : null}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}
