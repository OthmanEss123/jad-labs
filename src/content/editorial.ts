import type { Article, ClientLogo, SocialItem, Testimonial } from "./types";

/** Authorised client logos only. Empty until JadLabs provides proof + permission. */
export const clients: ClientLogo[] = [];

/** Approved testimonials only. Empty until a real, approved quote is supplied. */
export const testimonials: Testimonial[] = [];

/**
 * Articles. The entries below are FORMAT EXAMPLES (demo: true) with no date:
 * they are not presented as published history and are only visible in demo mode.
 */
export const articles: Article[] = [
  {
    slug: "exemple-tendances-communication",
    title: "Exemple de format — les tendances de la communication",
    category: "Stratégie",
    excerpt: "Format d’article de démonstration pour prévisualiser la mise en page éditoriale.",
    art: "ribbons",
    body: [
      {
        paragraphs: [
          "Ceci est un article de démonstration. Il sert uniquement à prévisualiser la mise en page des insights JadLabs et ne constitue pas une publication.",
        ],
      },
      {
        heading: "Structure recommandée",
        paragraphs: [
          "Une introduction courte qui pose la question, deux à quatre parties avec intertitres, des exemples concrets et une conclusion qui ouvre vers l’action.",
          "Ajoutez les sources citées, la date de publication réelle et l’auteur une fois l’article validé.",
        ],
      },
    ],
    published: false,
    demo: true,
  },
  {
    slug: "exemple-site-web-haut-de-gamme",
    title: "Exemple de format — pourquoi investir dans un site web",
    category: "Digital",
    excerpt: "Démonstration de carte d’article avec catégorie et visuel.",
    art: "interface",
    body: [
      { paragraphs: ["Article de démonstration non publié. Remplacez ce contenu par un texte validé par l’agence."] },
    ],
    published: false,
    demo: true,
  },
  {
    slug: "exemple-identite-de-marque",
    title: "Exemple de format — l’identité de marque",
    category: "Branding",
    excerpt: "Démonstration de mise en page éditoriale pour un article de branding.",
    art: "arches",
    body: [
      { paragraphs: ["Article de démonstration non publié. Remplacez ce contenu par un texte validé par l’agence."] },
    ],
    published: false,
    demo: true,
  },
];

/** Social reels. Demo slots show where real 9:16 videos + posters will go. */
export const socialItems: SocialItem[] = [
  { title: "Coulisses d’un tournage", art: "arches", demo: true },
  { title: "Création d’identité visuelle", art: "rings", demo: true },
  { title: "Lancement d’un site web", art: "interface", demo: true },
  { title: "Architecture & design de marque", art: "botanic", demo: true },
];
