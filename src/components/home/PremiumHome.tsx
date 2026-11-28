import Image from "next/image";
import Link from "next/link";
import { Icon, type IconName } from "@/components/ui/Icon";
import { services } from "@/content/services";
import { processSteps } from "@/content/agency";
import { getProjects } from "@/lib/content";
import { ContactCta } from "./sections";

const icons: IconName[] = ["target", "layers", "chip", "play", "chart"];
const concepts = [
  { image: "branding", label: "Identité de marque", title: "Une identité qui se ressent.", text: "Du premier regard au dernier détail.", href: "/expertises/branding" },
  { image: "studio", label: "Direction artistique", title: "Une autre idée de la création.", text: "La matière, la lumière et le sens.", href: "/expertises/contenus" },
];

export function PremiumHome() {
  const published = getProjects().filter(p => !p.demo);
  return (
    <div className="premium-home">
      <section className="launch" aria-labelledby="launch-title">
        <div className="container launch__copy">
          <p className="launch__eyebrow"><span /> JadLabs. Studio créatif & digital.</p>
          <h1 id="launch-title">Vos ambitions.<br /><span>Une autre dimension.</span></h1>
          <p className="launch__lead">Des marques singulières. Des expériences intuitives.<br className="desktop-break" /> Une même exigence, jusque dans les détails.</p>
          <div className="launch__actions">
            <Link href="/contact" className="btn btn--ink">Parlons de votre projet <Icon name="arrow" /></Link>
            <Link href="#univers" className="quiet-link">Découvrir le studio <Icon name="chevronDown" /></Link>
          </div>
        </div>
        <figure className="launch__image">
          <Image src="/images/editorial/digital.webp" alt="Concept JadLabs : site sur un ordinateur en aluminium et un smartphone en titane, photographiés en studio" width={1536} height={1024} sizes="(max-width: 800px) 100vw, 1100px" preload />
          <figcaption>Exploration digitale JadLabs · Visuel créé avec l’IA</figcaption>
        </figure>
      </section>

      <div className="specialties" aria-label="Les expertises JadLabs">
        <div className="container specialties__inner"><span>Pensé au Maroc.<br /><strong>Pour voir plus loin.</strong></span><div>{services.map(s => <Link key={s.slug} href={`/expertises/${s.slug}`}>{s.name}<Icon name="arrow" /></Link>)}</div></div>
      </div>

      <section className="showcase premium-section" id="univers" aria-labelledby="universe-title">
        <div className="container">
          <div className="premium-heading"><div><p className="kicker">L’exigence créative</p><h2 id="universe-title">Du sens.<br /><span>Et de la différence.</span></h2></div><p>Nous réunissons stratégie, design et technologie<br className="desktop-break" /> pour rendre votre marque impossible à confondre.</p></div>
          <div className="showcase__grid">
            {concepts.map((c, i) => <Link className={`showcase-card showcase-card--${i}`} href={c.href} key={c.image}>
              <div className="showcase-card__copy"><p className="kicker">{c.label}</p><h3>{c.title}</h3><p>{c.text}</p></div>
              <Image src={`/images/editorial/${c.image}.webp`} width={1536} height={1024} alt={`Exploration visuelle générée par IA : ${c.label}`} sizes="(max-width: 767px) 100vw, 50vw" />
              <span className="round-arrow" aria-hidden="true"><Icon name="arrow" /></span><span className="image-credit">Concept visuel · IA</span>
            </Link>)}
          </div>
          {published.length > 0 ? <div className="published-work"><h3>Nos réalisations</h3>{published.slice(0,3).map(p => <Link href={`/projets/${p.slug}`} key={p.slug}>{p.title}<Icon name="arrow" /></Link>)}</div> : null}
        </div>
      </section>

      <section className="capabilities premium-section" aria-labelledby="capabilities-title">
        <div className="container">
          <div className="premium-heading"><div><p className="kicker">Une équipe. Toutes les expertises.</p><h2 id="capabilities-title">Tout commence<br /><span>par une bonne idée.</span></h2></div><Link className="quiet-link" href="/expertises">Explorer nos expertises <Icon name="arrow" /></Link></div>
          <div className="capabilities__grid">{services.map((s,i) => <Link href={`/expertises/${s.slug}`} key={s.slug} className="capability"><span className="capability__icon"><Icon name={icons[i]} /></span><span className="capability__number">0{i+1}</span><h3>{s.name}</h3><p>{s.short}</p><span className="capability__more">En savoir plus <Icon name="arrow" /></span></Link>)}</div>
        </div>
      </section>

      <section className="digital-spotlight" aria-labelledby="digital-title">
        <div className="container digital-spotlight__inner">
          <Image src="/images/editorial/mobile.webp" width={1536} height={1024} alt="Concept de site JadLabs sur un smartphone en titane graphite, visuel généré par IA" sizes="(max-width: 800px) 100vw, 1280px" />
          <div className="digital-spotlight__copy"><p className="kicker">Pensé pour chaque écran.</p><h2 id="digital-title">L’expérience.<br /><span>Dans le détail.</span></h2><p>Du premier geste à la dernière interaction, nous créons des expériences digitales qui donnent envie d’aller plus loin.</p><Link href="/expertises/digital" className="btn">Découvrir le digital <Icon name="arrow" /></Link><ul aria-label="Notre approche digitale"><li>Design intuitif</li><li>Mobile d’abord</li><li>Développement sur mesure</li></ul></div>
          <span className="digital-spotlight__credit">Exploration digitale · Image générée par IA</span>
        </div>
      </section>

      <section className="studio-story premium-section" aria-labelledby="studio-title">
        <div className="container studio-story__grid">
          <figure><Image src="/images/editorial/studio.webp" width={1536} height={1024} alt="Vision créative d’un studio marocain lumineux, créée avec l’IA" sizes="(max-width: 800px) 100vw, 55vw" /><figcaption>Notre univers créatif · Mise en scène générée par IA</figcaption></figure>
          <div className="studio-story__copy"><p className="kicker">L’esprit JadLabs</p><h2 id="studio-title">De belles idées.<br /><span>Bien accompagnées.</span></h2><p>Nous aimons les idées claires, les échanges directs et le travail bien fait. De la première conversation à la mise en ligne, nous avançons avec vous.</p><p>Un partenaire créatif et digital au Maroc. Une vision d’ensemble. Le soin de chaque détail.</p><Link className="quiet-link" href="/agence">Rencontrer le studio <Icon name="arrow" /></Link></div>
        </div>
      </section>

      <section className="premium-method premium-section" aria-labelledby="method-title"><div className="container"><div className="premium-heading"><div><p className="kicker">De l’idée à l’impact</p><h2 id="method-title">Une méthode claire.<br /><span>À chaque étape.</span></h2></div><p>Vous savez où nous allons.<br />Et comment nous y allons.</p></div><ol>{processSteps.map(s=><li key={s.n}><span>{s.n}</span><h3>{s.title}</h3><p>{s.text}</p></li>)}</ol></div></section>
      <ContactCta />
    </div>
  );
}
