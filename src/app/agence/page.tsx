import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Agency, ContactCta, Process } from "@/components/home/sections";
import { DemoNote } from "@/components/ui/DemoBadge";
import { Icon, type IconName } from "@/components/ui/Icon";
import { services } from "@/content/services";
import { values } from "@/content/agency";
import { DEMO_MODE } from "@/lib/config";

export const metadata: Metadata = {
  title: "L’agence",
  description: "JadLabs, partenaire créatif et digital basé au Maroc : vision, valeurs, méthode et équipe.",
  alternates: { canonical: "/agence" },
};

export default function AgencyPage() {
  return (
    <>
      <PageHero
        eyebrow="L’agence"
        title={
          <>
            Un studio créatif <span className="hero__accent">et technologique</span>
          </>
        }
        lead="JadLabs réunit stratégie, création, production et développement pour accompagner les marques, les institutions et les entreprises au Maroc et au-delà."
        crumbs={[{ label: "L’agence" }]}
      />
      <Agency />

      <section className="section section--ivory" aria-labelledby="vision-title">
        <div className="container split">
          <div className="section-head">
            <h2 id="vision-title">Notre vision</h2>
          </div>
          <div className="prose">
            <p className="lead">
              Une bonne communication naît d’une idée claire, d’une exécution soignée et d’outils digitaux qui servent réellement les
              objectifs de l’entreprise.
            </p>
            <p>
              C’est pourquoi nous travaillons avec une équipe intégrée : la même vision guide la stratégie, l’identité, les contenus, les
              sites et les plateformes SaaS que nous concevons. Moins d’intermédiaires, plus de cohérence.
            </p>
            <ul className="check-list">
              {values.map((v) => (
                <li key={v.title}>
                  <Icon name={v.icon as IconName} /> <strong>{v.title}</strong> — {v.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Process />

      <section className="section section--stone" aria-labelledby="team-title">
        <div className="container split">
          <div className="section-head">
            <h2 id="team-title">Équipe</h2>
            <p className="lead">Des profils complémentaires autour de {services.length} expertises : stratégie, design, production et développement.</p>
          </div>
          {DEMO_MODE ? (
            <DemoNote>
              Emplacement de la présentation de l’équipe (portraits authentiques autorisés, rôles, courte bio). Aucun portrait n’est généré ou
              inventé : cette zone sera complétée avec les contenus fournis par l’agence.
            </DemoNote>
          ) : (
            <p className="muted">Envie de rejoindre l’aventure ou de collaborer ? Écrivez-nous depuis la page contact.</p>
          )}
        </div>
      </section>
      <ContactCta />
    </>
  );
}
