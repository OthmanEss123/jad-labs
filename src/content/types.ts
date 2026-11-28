/**
 * Typed content layer. Every commercial fact (client, metric, quote, article)
 * must be validated by JadLabs before `published: true` is set.
 * `demo: true` content is ONLY rendered when demo mode is enabled
 * (see src/lib/config.ts) and is always labelled as such in the UI.
 */

export type ArtVariant = "arches" | "ribbons" | "botanic" | "interface" | "monolith" | "rings";

export type ProjectCategory = "Branding" | "Digital" | "Contenus" | "Campagne" | "Stratégie";

export interface MediaItem {
  type: "image" | "video" | "art";
  /** Path under /public for real media (e.g. /projects/slug/01.webp). */
  src?: string;
  poster?: string;
  /** WebVTT captions for spoken video. */
  captions?: string;
  width?: number;
  height?: number;
  alt: string;
  caption?: string;
  /** Procedural decorative visual used only for demo content. */
  art?: ArtVariant;
}

export interface VerifiedMetric {
  value: string;
  label: string;
  /** Measurement period, e.g. "janv.–mars 2026". Required. */
  period: string;
  /** Definition of the metric and data source (internal, authorised). Required. */
  source: string;
}

export interface Project {
  slug: string;
  title: string;
  client?: string;
  categories: ProjectCategory[];
  sector: string;
  year?: number;
  mission: string;
  excerpt: string;
  cover: MediaItem;
  context?: string;
  objective?: string;
  approach?: string[];
  deliverables: string[];
  media: MediaItem[];
  video?: MediaItem;
  verifiedMetrics: VerifiedMetric[];
  featured?: boolean;
  published: boolean;
  demo: boolean;
}

export type ServiceVisual = "cube" | "ring" | "pillars" | "play" | "bars";

export interface Service {
  slug: string;
  name: string;
  short: string;
  description: string;
  pillars: { title: string; text: string }[];
  deliverables: string[];
  visual: ServiceVisual;
}

export interface Testimonial {
  quote: string;
  person: string;
  role: string;
  company: string;
  logo?: string;
  approved: boolean;
  demo?: boolean;
}

export interface ClientLogo {
  name: string;
  logo: string;
  href?: string;
  approved: boolean;
}

export interface Article {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  /** ISO date — only for really published articles. */
  publishedAt?: string;
  readingMinutes?: number;
  body: { heading?: string; paragraphs: string[] }[];
  art: ArtVariant;
  published: boolean;
  demo: boolean;
}

export interface SocialItem {
  title: string;
  /** 9:16 MP4 under /public/social. */
  video?: string;
  poster?: string;
  captions?: string;
  href?: string;
  art: ArtVariant;
  demo: boolean;
}

export interface SiteConfig {
  name: string;
  legalName?: string;
  tagline: string;
  description: string;
  locale: "fr" | "en";
  instagram: string;
  /** Other official networks — add only verified URLs. */
  socialLinks: { label: string; href: string; icon: "instagram" | "linkedin" | "youtube" | "tiktok" | "behance" }[];
  showreel?: { src: string; poster: string; captions?: string } | null;
}
