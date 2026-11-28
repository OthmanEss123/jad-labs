import Link from "next/link";
import { Logo } from "./Logo";
import { Icon } from "@/components/ui/Icon";
import { Year } from "./Year";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { CONTACT_EMAIL } from "@/lib/config";

export function SiteFooter({ showInsights }: { showInsights: boolean }) {
  return (
    <footer className="site-footer on-dark">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link href="/" aria-label="JadLabs — accueil" className="site-footer__logo">
              <Logo height={96} />
            </Link>
            <p>
              Agence de communication créative
              <br />& digitale au Maroc.
            </p>
            {CONTACT_EMAIL ? (
              <a className="site-footer__mail" href={`mailto:${CONTACT_EMAIL}`}>
                <Icon name="mail" /> {CONTACT_EMAIL}
              </a>
            ) : null}
          </div>

          <nav aria-label="Navigation" className="site-footer__col">
            <h2>Navigation</h2>
            <ul>
              <li><Link href="/">Accueil</Link></li>
              <li><Link href="/projets">Réalisations</Link></li>
              <li><Link href="/expertises">Expertises</Link></li>
              <li><Link href="/le-lab">Le Lab</Link></li>
            </ul>
          </nav>
          <nav aria-label="L’agence" className="site-footer__col">
            <h2>L’agence</h2>
            <ul>
              <li><Link href="/agence">À propos</Link></li>
              <li><Link href="/agence#methode">Méthode</Link></li>
              {showInsights ? <li><Link href="/insights">Insights</Link></li> : null}
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
          <nav aria-label="Expertises" className="site-footer__col">
            <h2>Expertises</h2>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/expertises/${s.slug}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="site-footer__col site-footer__social">
            <h2>Suivez-nous</h2>
            <ul className="social-list">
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
        </div>
        <div className="site-footer__bottom">
          <p>
            © <Year /> JadLabs. Tous droits réservés.
          </p>
          <ul>
            <li><Link href="/mentions-legales">Mentions légales</Link></li>
            <li><Link href="/confidentialite">Confidentialité</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
