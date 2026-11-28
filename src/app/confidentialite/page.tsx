import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { DemoNote } from "@/components/ui/DemoBadge";
import { CONTACT_EMAIL } from "@/lib/config";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  alternates: { canonical: "/confidentialite" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Politique de confidentialité" crumbs={[{ label: "Confidentialité" }]} />
      <section className="section section--ivory">
        <div className="container--narrow prose">
          <DemoNote>Projet de texte à faire valider par un conseil juridique avant la mise en ligne (notamment les formalités auprès de la CNDP).</DemoNote>
          <h2>Données collectées</h2>
          <p>
            Lorsque vous utilisez le formulaire de contact, nous collectons les informations que vous saisissez : nom, entreprise, email,
            téléphone (facultatif), besoin, budget et calendrier indicatifs (facultatifs) et votre message.
          </p>
          <h2>Finalité</h2>
          <p>Ces données servent uniquement à répondre à votre demande et à vous adresser, le cas échéant, une proposition commerciale.</p>
          <h2>Base et durée de conservation</h2>
          <p>
            Le traitement repose sur votre consentement, exprimé en cochant la case du formulaire. Les données sont conservées pendant la
            durée nécessaire au traitement de votre demande et au suivi de la relation commerciale.
          </p>
          <h2>Destinataires</h2>
          <p>
            Les données sont destinées à l’équipe JadLabs. Elles peuvent transiter par un prestataire technique d’envoi d’emails ou
            d’automatisation configuré par l’agence. Elles ne sont ni vendues ni cédées.
          </p>
          <h2>Cookies et mesure d’audience</h2>
          <p>
            Ce site n’installe aucun cookie publicitaire ni outil de mesure d’audience par défaut. Si un outil de mesure est ajouté, il ne sera
            activé qu’après recueil de votre consentement.
          </p>
          <h2>Vos droits</h2>
          <p>
            Conformément à la loi n° 09-08 relative à la protection des personnes physiques à l’égard du traitement des données à caractère
            personnel, vous disposez d’un droit d’accès, de rectification et d’opposition.
            {CONTACT_EMAIL ? (
              <>
                {" "}
                Pour l’exercer, écrivez à <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </>
            ) : (
              <> Pour l’exercer, contactez-nous via la page contact.</>
            )}
          </p>
        </div>
      </section>
    </>
  );
}
