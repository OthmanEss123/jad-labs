import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { ArticleCard, ContactCta } from "@/components/home/sections";
import { DemoNote } from "@/components/ui/DemoBadge";
import { Icon } from "@/components/ui/Icon";
import { getArticles } from "@/lib/content";
import { site } from "@/content/site";
import { DEMO_MODE } from "@/lib/config";

export const metadata: Metadata = {
  title: "Insights",
  description: "Analyses, tendances et conseils de JadLabs pour une communication plus efficace et innovante.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  const articles = getArticles();
  return (
    <>
      <PageHero eyebrow="Journal" title="Insights" lead="Analyses, tendances et conseils pour une communication plus efficace et innovante." crumbs={[{ label: "Insights" }]} />
      <section className="section section--ivory">
        <div className="container">
          {DEMO_MODE && articles.some((a) => a.demo) ? (
            <DemoNote>Exemples de format uniquement : aucun de ces articles n’est publié ni daté. Ils sont masqués en production.</DemoNote>
          ) : null}
          {articles.length ? (
            <ul className="article-cards article-cards--page">
              {articles.map((a) => (
                <li key={a.slug}>
                  <ArticleCard article={a} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty">
              <h2 className="display">Premiers articles en préparation</h2>
              <p className="muted">Nos analyses seront publiées ici. En attendant, suivez nos contenus sur Instagram.</p>
              <a className="btn btn--ink" href={site.instagram} target="_blank" rel="noopener noreferrer">
                <Icon name="instagram" /> @jadlabsmaroc <span className="sr-only">(nouvel onglet)</span>
              </a>
            </div>
          )}
        </div>
      </section>
      <ContactCta />
    </>
  );
}
