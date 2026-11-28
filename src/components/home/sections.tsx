import Link from "next/link";
import Image from "next/image";
import { Picto3D } from "@/components/art/Picto3D";
import { ProjectArt } from "@/components/art/ProjectArt";
import { ProjectCarousel } from "@/components/projects/ProjectCarousel";
import { SceneMount } from "@/components/three/SceneMount";
import { DemoBadge, DemoNote } from "@/components/ui/DemoBadge";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Showreel } from "./Showreel";
import { labThemes, processSteps, values } from "@/content/agency";
import { services } from "@/content/services";
import { site } from "@/content/site";
import type { Article, ClientLogo, Project, SocialItem, Testimonial } from "@/content/types";
import { CONTACT_EMAIL, DEMO_MODE, whatsappLink } from "@/lib/config";
import { t } from "@/lib/i18n";

/* 01 — Hero ----------------------------------------------------------------- */
export function Hero() {
  return (
    <section className="hero on-dark" aria-labelledby="hero-title">
      <div className="hero__ambient" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">Studio créatif &amp; digital · Maroc</p>
          <h1 id="hero-title">
            Des idées qui<br />créent <span className="hero__accent">de l’impact.</span>
          </h1>
          <p className="hero__lead">
            De la stratégie à l’expérience digitale, nous donnons forme aux ambitions des marques.
            Avec du sens, du caractère et une exigence de chaque détail.
          </p>
          <div className="hero__actions">
            <Link href="/projets" className="btn">
              Découvrir nos projets <Icon name="arrow" />
            </Link>
            <Link href="/expertises" className="btn btn--ghost">
              Nos expertises
            </Link>
            <Showreel showreel={site.showreel ?? null} demo={DEMO_MODE} />
          </div>
          <ul className="hero__services" aria-label="Ce que nous faisons">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/expertises/${s.slug}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero__visual">
          <div className="hero__visual-top"><span>JADLABS — CREATIVE OBJECTS</span><span>VOL. 01</span></div>
          <SceneMount scene="hero" fallback="/3d/hero-fallback.svg" eager className="scene--hero" />
          <div className="hero__visual-caption"><span className="hero__live-dot" /><span>La rencontre de l’idée et de la matière.</span><span className="hero__visual-index">01 / 03</span></div>
        </div>
      </div>
      <div className="container hero__footer"><span>Stratégie. Design. Digital.</span><Link href="#projects-title">Explorer notre univers <Icon name="arrow" /></Link><span>Basés au Maroc · Ouverts sur le monde</span></div>
    </section>
  );
}

/* 02 — Trust ---------------------------------------------------------------- */
export function Trust({ clients }: { clients: ClientLogo[] }) {
  if (!clients.length) return null;
  return (
    <section className="trust" aria-labelledby="trust-title">
      <div className="container trust__inner">
        <div className="trust__head">
          <h2 id="trust-title" className="trust__title">
            Ils nous font confiance
          </h2>
          <p className="muted">Des marques ambitieuses qui partagent notre exigence.</p>
        </div>
        {clients.length ? (
          <ul className="trust__logos">
            {clients.map((c) => (
              <li key={c.name}>
                {c.href ? (
                  <Link href={c.href}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.logo} alt={c.name} loading="lazy" />
                  </Link>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={c.logo} alt={c.name} loading="lazy" />
                )}
              </li>
            ))}
          </ul>
        ) : (
          <div className="trust__demo">
            <ul className="trust__logos trust__logos--slots" aria-label="Emplacements de logos clients (démonstration)">
              {Array.from({ length: 6 }, (_, i) => (
                <li key={i}>
                  <span>Logo client autorisé</span>
                </li>
              ))}
            </ul>
            <DemoNote>Aucun logo n’est affiché sans preuve de collaboration et autorisation écrite. Section masquée en production tant qu’elle est vide.</DemoNote>
          </div>
        )}
      </div>
    </section>
  );
}

/* 03 — Selected projects ---------------------------------------------------- */
export function SelectedProjects({ projects }: { projects: Project[] }) {
  return (
    <section className="section section--ivory projects-home" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-head section-head--row">
          <div className="section-head">
            <h2 id="projects-title">Projets sélectionnés</h2>
            <p className="lead">Des réalisations qui illustrent notre approche : créative, stratégique et orientée résultats.</p>
          </div>
          {projects.length ? (
            <Link href="/projets" className="link-arrow">
              {t.common.allProjects} <Icon name="arrow" />
            </Link>
          ) : null}
        </div>
        {projects.length ? (
          <ProjectCarousel
            projects={projects.map(({ slug, title, excerpt, categories, cover, demo }) => ({ slug, title, excerpt, categories, cover, demo }))}
          />
        ) : (
          <PortfolioPending />
        )}
      </div>
    </section>
  );
}

export function PortfolioPending() {
  return (
    <div className="pending">
      <div className="pending__art" aria-hidden="true">
        <ProjectArt variant="monolith" uid="pending" />
      </div>
      <div className="pending__copy">
        <h3 className="display">Nos études de cas sont en cours de publication</h3>
        <p className="muted">
          Nous préparons la mise en ligne de nos réalisations avec l’accord de nos clients. En attendant, nous vous présentons nos
          références lors d’un premier échange.
        </p>
        <Link href="/contact" className="btn btn--ink">
          Demander nos références <Icon name="arrow" />
        </Link>
      </div>
    </div>
  );
}

/* 04 — Expertises ----------------------------------------------------------- */
export function Expertises() {
  return (
    <section className="section section--stone expertises-home" aria-labelledby="expertises-title">
      <div className="container expertises-home__grid">
        <div className="section-head expertises-home__head">
          <h2 id="expertises-title">Nos expertises</h2>
          <p className="lead">Une offre intégrée pour faire grandir votre marque, renforcer votre image et accélérer votre performance.</p>
          <Link href="/expertises" className="btn btn--ink">
            Explorer nos expertises <Icon name="arrow" />
          </Link>
        </div>
        <ul className="service-cards">
          {services.map((s, i) => (
            <li key={s.slug} data-reveal style={{ ["--reveal-i" as string]: i }}>
              <Link href={`/expertises/${s.slug}`} className="service-card">
                <Picto3D visual={s.visual} />
                <h3>{s.name}</h3>
                <p>{s.short}</p>
                <span className="service-card__more" aria-hidden="true">
                  <Icon name="arrow" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 05 — Case study ----------------------------------------------------------- */
export function CaseStudy({ project }: { project?: Project }) {
  if (!project) return null;
  return (
    <section className="section section--ink case-home" aria-labelledby="case-title">
      <div className="container case-home__grid">
        <div className="case-home__copy">
          <div className="section-head">
            <h2 id="case-title">Étude de cas</h2>
            <p className="lead">De la stratégie à l’activation : comment un défi de marque devient une expérience complète.</p>
          </div>
          <div className="case-home__project">
            <p className="tag accent">{project.categories.join(" · ")}</p>
            <h3 className="display case-home__name">
              {project.title} {project.demo ? <DemoBadge light /> : null}
            </h3>
            {project.objective ? <p className="muted">{project.objective}</p> : null}
            <ul className="case-home__deliverables" aria-label="Livrables">
              {project.deliverables.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <Link href={`/projets/${project.slug}`} className="btn btn--ghost">
            Voir l’étude de cas <Icon name="arrow" />
          </Link>
        </div>
        <div className="case-home__visual">
          <SceneMount scene="case" fallback="/3d/case-fallback.svg" className="scene--case" />
        </div>
        <aside className="case-home__results" aria-label="Résultats">
          {project.verifiedMetrics.length ? (
            <ul>
              {project.verifiedMetrics.map((m) => (
                <li key={m.label}>
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                  <small>
                    {m.period} — {m.source}
                  </small>
                </li>
              ))}
            </ul>
          ) : (
            <>
              <p className="case-home__results-title">Résultats</p>
              <p className="muted">{t.common.noMetrics}</p>
            </>
          )}
        </aside>
      </div>
    </section>
  );
}

/* 06 — Process -------------------------------------------------------------- */
export function Process() {
  return (
    <section className="section section--ivory process" aria-labelledby="process-title" id="methode">
      <div className="container process__grid">
        <div className="section-head">
          <h2 id="process-title">Notre processus</h2>
          <p className="lead">Une méthode agile et collaborative, qui allie créativité, rigueur et impact.</p>
        </div>
        <ol className="process__steps">
          {processSteps.map((s, i) => (
            <li key={s.n} className="step" data-reveal style={{ ["--reveal-i" as string]: i }}>
              <span className="step__n">{s.n}</span>
              <span className="step__icon">
                <Icon name={s.icon as IconName} />
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* 07 — Agency --------------------------------------------------------------- */
export function Agency() {
  return (
    <section className="section section--stone agency-home" aria-labelledby="agency-title">
      <div className="container agency-home__grid">
        <div className="agency-visual">
          <Image src="/images/editorial/studio.webp" alt="Notre univers créatif : mise en scène de studio générée par IA" width={1536} height={1024} sizes="(max-width: 800px) 100vw, 50vw" />
          <p className="agency-visual__note">Notre univers créatif · Visuel généré par IA</p>
        </div>
        <div className="agency-home__copy">
          <div className="section-head">
            <h2 id="agency-title">L’agence JadLabs</h2>
            <p className="lead">
              Un partenaire créatif et digital, basé au Maroc, qui accompagne les marques, les institutions et les entreprises dans leur
              communication, leur transformation digitale et leur croissance.
            </p>
          </div>
          <ul className="values">
            {values.map((v) => (
              <li key={v.title}>
                <Icon name={v.icon as IconName} />
                <div>
                  <strong>{v.title}</strong>
                  <span>{v.text}</span>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/agence" className="btn btn--ink">
            Découvrir l’agence <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* 08 — Lab ------------------------------------------------------------------ */
export function Lab() {
  return (
    <section className="section section--ink lab-home" aria-labelledby="lab-title">
      <div className="container lab-home__grid">
        <div className="section-head">
          <h2 id="lab-title">Le Lab JadLabs</h2>
          <p className="lead">
            Notre espace d’exploration et d’innovation, où nous testons les nouveaux usages, les technologies émergentes et les formats
            créatifs de demain.
          </p>
          <Link href="/le-lab" className="btn btn--ghost">
            Explorer le Lab <Icon name="arrow" />
          </Link>
        </div>
        <div className="lab-home__visual">
          <SceneMount scene="lab" fallback="/3d/lab-fallback.svg" className="scene--lab" />
        </div>
        <ul className="lab-themes">
          {labThemes.map((l) => (
            <li key={l.title}>
              <Icon name={l.icon as IconName} />
              <div>
                <strong>{l.title}</strong>
                <span>{l.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* 09 — Social --------------------------------------------------------------- */
export function Social({ items }: { items: SocialItem[] }) {
  return (
    <section className="section section--ivory social" aria-labelledby="social-title">
      <div className="container social__grid">
        <div className="section-head">
          <h2 id="social-title">Nos contenus &amp; réseaux sociaux</h2>
          <p className="lead">Inspiration, coulisses, réalisations et veille créative. Rejoignez la communauté JadLabs.</p>
          <ul className="social-list social-list--light">
            {site.socialLinks.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer">
                  <Icon name={s.icon} />
                  <span>{s.label}</span>
                  <span className="sr-only">(nouvel onglet)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        {items.length ? (
          <ul className="reels" aria-label="Contenus récents">
            {items.map((r, i) => (
              <li key={r.title} className="reel">
                {r.video ? (
                  <video controls preload="none" playsInline poster={r.poster} muted>
                    <source src={r.video} type="video/mp4" />
                    {r.captions ? <track kind="captions" src={r.captions} srcLang="fr" label="Français" default /> : null}
                  </video>
                ) : (
                  <div className="reel__art" aria-hidden="true">
                    <ProjectArt variant={r.art} uid={`reel-${i}`} />
                  </div>
                )}
                <div className="reel__overlay on-dark">
                  <span className="reel__play" aria-hidden="true">
                    <Icon name="play" />
                  </span>
                  <p>{r.title}</p>
                  {r.demo ? <DemoBadge light label="Reel à intégrer" /> : null}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <a className="social__cta" href={site.instagram} target="_blank" rel="noopener noreferrer">
            <Icon name="instagram" />
            <span>
              <strong>@jadlabsmaroc</strong>
              <span>Voir nos contenus sur Instagram</span>
            </span>
            <Icon name="external" />
            <span className="sr-only">(nouvel onglet)</span>
          </a>
        )}
      </div>
    </section>
  );
}

/* 10 — Testimonials --------------------------------------------------------- */
export function Testimonials({ items }: { items: Testimonial[] }) {
  if (!items.length) return null;
  const first = items[0];
  return (
    <section className="section--ink testimonials" aria-labelledby="testimonials-title">
      <div className="container testimonials__grid">
        <div className="section-head">
          <h2 id="testimonials-title">Ils parlent de nous</h2>
          <p className="lead">La confiance de nos clients est notre plus belle réussite.</p>
        </div>
        {first ? (
          <figure className="testimonial">
            <Icon name="quote" />
            <blockquote>
              <p>« {first.quote} »</p>
            </blockquote>
            <figcaption>
              <strong>{first.person}</strong>
              <span>
                {first.role}, {first.company}
              </span>
            </figcaption>
          </figure>
        ) : (
          <div className="testimonial testimonial--empty">
            <Icon name="quote" />
            <p className="display">Emplacement réservé à un témoignage client authentique et approuvé.</p>
            <DemoNote>Aucune citation n’est inventée. Cette section est masquée en production tant qu’aucun témoignage validé n’est disponible.</DemoNote>
          </div>
        )}
      </div>
    </section>
  );
}

/* 11 — Insights ------------------------------------------------------------- */
export function Insights({ articles }: { articles: Article[] }) {
  if (!articles.length) return null;
  return (
    <section className="section section--ivory insights-home" aria-labelledby="insights-title">
      <div className="container insights-home__grid">
        <div className="section-head">
          <h2 id="insights-title">Nos insights</h2>
          <p className="lead">Analyses, tendances et conseils pour une communication plus efficace et innovante.</p>
          <Link href="/insights" className="link-arrow">
            Voir tous les articles <Icon name="arrow" />
          </Link>
        </div>
        <ul className="article-cards">
          {articles.slice(0, 3).map((a) => (
            <li key={a.slug}>
              <ArticleCard article={a} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="article-card">
      <div className="article-card__art" aria-hidden="true">
        <ProjectArt variant={article.art} uid={`art-${article.slug}`} />
      </div>
      <div className="article-card__body">
        <p className="tag accent">{article.category}</p>
        <h3>
          <Link href={`/insights/${article.slug}`} className="stretched">
            {article.title}
          </Link>
        </h3>
        <p className="muted article-card__meta">
          {article.publishedAt ? (
            <time dateTime={article.publishedAt}>{new Date(article.publishedAt).toLocaleDateString("fr-FR", { dateStyle: "long" })}</time>
          ) : (
            "Non publié"
          )}
          {article.demo ? <DemoBadge /> : null}
        </p>
      </div>
    </article>
  );
}

/* 12 — Contact CTA ---------------------------------------------------------- */
export function ContactCta() {
  const wa = whatsappLink("Bonjour JadLabs, je souhaite parler d’un projet.");
  return (
    <section className="consultation" aria-labelledby="cta-title">
      <div className="container">
        <p className="kicker">Votre prochain chapitre</p>
        <h2 id="cta-title">Les grandes idées<br /><span>commencent par un échange.</span></h2>
        <p>Une ambition, une question, une envie de faire autrement ? Parlons-en.</p>
        <div className="launch__actions">
          <Link href="/contact" className="btn btn--ink">Parlons de votre projet <Icon name="arrow" /></Link>
          {CONTACT_EMAIL ? <a href={`mailto:${CONTACT_EMAIL}`} className="quiet-link">Écrire un email <Icon name="arrow" /></a> : null}
          {wa ? <a href={wa} className="quiet-link" target="_blank" rel="noopener noreferrer" data-track="whatsapp_click">WhatsApp <Icon name="whatsapp" /></a> : null}
        </div>
      </div>
    </section>
  );
}
