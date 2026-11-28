import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { BriefForm } from "@/components/contact/BriefForm";
import { Icon } from "@/components/ui/Icon";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { CONTACT_EMAIL, whatsappLink } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact — démarrer un projet",
  description: "Parlez-nous de votre projet : envoyez votre brief à JadLabs, agence de communication et de digitalisation au Maroc.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const wa = whatsappLink("Bonjour JadLabs, je souhaite parler d’un projet.");
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Parlons de <span className="hero__accent">votre projet</span>
          </>
        }
        lead="Quelques lignes suffisent pour démarrer : contexte, objectifs et délais. Nous revenons vers vous avec des questions ou une première proposition."
        crumbs={[{ label: "Contact" }]}
      />
      <section className="section section--ivory">
        <div className="container contact-grid">
          <div className="contact-card">
            <h2 className="contact-card__title">Votre brief</h2>
            <BriefForm services={services.map((s) => s.name)} fallbackEmail={CONTACT_EMAIL} />
          </div>
          <aside className="contact-aside" aria-label="Autres moyens de contact">
            <h2 className="small-title">Comment ça se passe</h2>
            <ol className="contact-steps">
              <li>
                <strong>1. Votre brief</strong>
                <span>Vous décrivez votre besoin, même de façon sommaire.</span>
              </li>
              <li>
                <strong>2. Un premier échange</strong>
                <span>Nous clarifions ensemble vos objectifs et vos contraintes.</span>
              </li>
              <li>
                <strong>3. Une proposition</strong>
                <span>Approche, livrables, planning et budget détaillés.</span>
              </li>
            </ol>
            <h2 className="small-title">Nous joindre</h2>
            <ul className="contact-links">
              {CONTACT_EMAIL ? (
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`}>
                    <Icon name="mail" /> {CONTACT_EMAIL}
                  </a>
                </li>
              ) : null}
              {wa ? (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer" data-track="whatsapp_click">
                    <Icon name="whatsapp" /> WhatsApp <span className="sr-only">(nouvel onglet)</span>
                  </a>
                </li>
              ) : null}
              <li>
                <a href={site.instagram} target="_blank" rel="noopener noreferrer">
                  <Icon name="instagram" /> @jadlabsmaroc <span className="sr-only">(nouvel onglet)</span>
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </section>
    </>
  );
}
