import type { SiteConfig } from "./types";

export const site: SiteConfig = {
  name: "JadLabs",
  tagline: "Des idées qui créent de l’impact",
  description:
    "JadLabs, agence de communication et de digitalisation au Maroc : stratégie, branding, sites web et SaaS, contenus, social media et campagnes.",
  locale: "fr",
  // Communicated in the brief (docs/ASSETS_ET_CONTENUS.md).
  instagram: "https://www.instagram.com/jadlabsmaroc/",
  // Add LinkedIn / YouTube / TikTok here ONLY once the official URLs are confirmed.
  socialLinks: [{ label: "Instagram", href: "https://www.instagram.com/jadlabsmaroc/", icon: "instagram" }],
  // Set to { src: "/showreel/showreel.mp4", poster: "/showreel/poster.webp", captions: "/showreel/fr.vtt" }
  // once the official showreel is delivered.
  showreel: null,
};
