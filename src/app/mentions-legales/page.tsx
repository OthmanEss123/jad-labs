import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { DemoNote } from "@/components/ui/DemoBadge";
import { site } from "@/content/site";
import { CONTACT_EMAIL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Mentions légales",
  alternates: { canonical: "/mentions-legales" },
};

/** Legal identity fields — to be filled by JadLabs and validated by a legal advisor before launch. */
const legal = {
  company: process.env.NEXT_PUBLIC_LEGAL_COMPANY || "",
  form: process.env.NEXT_PUBLIC_LEGAL_FORM || "",
  address: process.env.NEXT_PUBLIC_LEGAL_ADDRESS || "",
  rc: process.env.NEXT_PUBLIC_LEGAL_RC || "",
  ice: process.env.NEXT_PUBLIC_LEGAL_ICE || "",
  director: process.env.NEXT_PUBLIC_LEGAL_DIRECTOR || "",
  host: process.env.NEXT_PUBLIC_LEGAL_HOST || "",
};

const Field = ({ label, value }: { label: string; value: string }) => (
  <div>
    <dt>{label}</dt>
    <dd>{value || <span className="todo">À compléter</span>}</dd>
  </div>
);

export default function LegalPage() {
  const missing = Object.values(legal).some((v) => !v);
  return (
    <>
      <PageHero title="Mentions légales" crumbs={[{ label: "Mentions légales" }]} />
      <section className="section section--ivory">
        <div className="container--narrow prose">
          {missing ? (
            <DemoNote>
              Informations d’identification à compléter via les variables d’environnement NEXT_PUBLIC_LEGAL_* et à faire valider par un
              conseil juridique avant la mise en ligne.
            </DemoNote>
          ) : null}
          <h2>Éditeur du site</h2>
          <dl className="legal-list">
            <Field label="Dénomination" value={legal.company || site.name} />
            <Field label="Forme juridique" value={legal.form} />
            <Field label="Siège social" value={legal.address} />
            <Field label="Registre du commerce" value={legal.rc} />
            <Field label="ICE" value={legal.ice} />
            <Field label="Directeur de la publication" value={legal.director} />
            <Field label="Contact" value={CONTACT_EMAIL ?? ""} />
          </dl>
          <h2>Hébergement</h2>
          <dl className="legal-list">
            <Field label="Hébergeur" value={legal.host} />
          </dl>
          <h2>Propriété intellectuelle</h2>
          <p>
            L’ensemble des éléments de ce site (textes, identité visuelle, logo, compositions graphiques et 3D, code) est protégé. Toute
            reproduction sans autorisation écrite préalable de JadLabs est interdite. Les visuels de projets restent la propriété de leurs
            ayants droit respectifs et sont présentés avec leur accord.
          </p>
          <h2>Responsabilité</h2>
          <p>
            JadLabs s’efforce d’assurer l’exactitude des informations diffusées sur ce site et se réserve le droit d’en modifier le contenu à
            tout moment.
          </p>
        </div>
      </section>
    </>
  );
}
