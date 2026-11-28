import type { Service } from "./types";

/**
 * Service offer based on starter/content.example.json.
 * Wording to be validated by JadLabs before launch (see QA report).
 */
export const services: Service[] = [
  {
    slug: "strategie",
    name: "Stratégie & Conseil",
    short: "Positionnement, plateforme de marque, stratégie de communication et digitale.",
    description:
      "Avant de produire, nous clarifions. Nous analysons votre marché, vos publics et vos objectifs pour définir un positionnement lisible et une feuille de route de communication et de digitalisation réaliste.",
    pillars: [
      { title: "Diagnostic", text: "Audit de marque, de présence digitale et de parcours client." },
      { title: "Positionnement", text: "Plateforme de marque, promesse, territoire et messages clés." },
      { title: "Feuille de route", text: "Priorités, canaux, calendrier et indicateurs à suivre." },
    ],
    deliverables: [
      "Atelier de cadrage",
      "Audit de communication et digital",
      "Plateforme de marque",
      "Stratégie de communication",
      "Plan de digitalisation",
    ],
    visual: "cube",
  },
  {
    slug: "branding",
    name: "Branding & Identité",
    short: "Identité visuelle, direction artistique et univers de marque.",
    description:
      "Nous construisons des identités cohérentes et durables : un nom, un signe, un système graphique et une direction artistique capables de vivre sur tous les supports.",
    pillars: [
      { title: "Identité", text: "Logotype, symbole, couleurs, typographies et règles d’usage." },
      { title: "Direction artistique", text: "Univers visuel, photographie, motion et ton éditorial." },
      { title: "Déclinaisons", text: "Papeterie, signalétique, packaging, supports digitaux." },
    ],
    deliverables: ["Identité visuelle", "Charte graphique", "Direction artistique", "Kit de déclinaisons", "Templates réseaux sociaux"],
    visual: "ring",
  },
  {
    slug: "digital",
    name: "Digital & Web",
    short: "Sites web, plateformes SaaS, expériences digitales et digitalisation.",
    description:
      "Nous concevons et développons des sites, des plateformes et des outils SaaS performants, accessibles et pensés pour la conversion — de l’architecture UX au déploiement.",
    pillars: [
      { title: "UX & UI", text: "Architecture de l’information, parcours, maquettes et design system." },
      { title: "Développement", text: "Sites vitrines, e-commerce, plateformes web et SaaS sur mesure." },
      { title: "Digitalisation", text: "Automatisation de processus, outils internes et intégrations." },
    ],
    deliverables: ["Site vitrine ou corporate", "Plateforme / SaaS", "Expérience 3D / WebGL", "SEO technique", "Maintenance et évolutions"],
    visual: "pillars",
  },
  {
    slug: "contenus",
    name: "Contenus & Social Media",
    short: "Stratégie de contenu, production photo & vidéo, gestion des réseaux.",
    description:
      "Nous imaginons et produisons des contenus qui donnent envie de s’arrêter : formats courts, tournages, photographie et animation éditoriale de vos réseaux.",
    pillars: [
      { title: "Ligne éditoriale", text: "Piliers de contenu, formats, calendrier et ton." },
      { title: "Production", text: "Tournage, photographie, motion design, reels et voix off." },
      { title: "Animation", text: "Publication, community management et reporting." },
    ],
    deliverables: ["Stratégie social media", "Production de reels", "Shooting photo", "Motion design", "Community management"],
    visual: "play",
  },
  {
    slug: "performance",
    name: "Campagnes & Performance",
    short: "Concepts créatifs, activation 360°, médias et mesure d’impact.",
    description:
      "Nous concevons des campagnes qui associent une idée forte et une diffusion maîtrisée, avec un suivi des indicateurs défini dès le départ.",
    pillars: [
      { title: "Concept", text: "Idée créative, déclinaisons et plan d’activation." },
      { title: "Diffusion", text: "Campagnes Meta, TikTok, Google et partenariats." },
      { title: "Mesure", text: "Tracking consenti, tableaux de bord et optimisation." },
    ],
    deliverables: ["Concept de campagne", "Création publicitaire", "Plan média", "Paramétrage du suivi", "Bilan de campagne"],
    visual: "bars",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
