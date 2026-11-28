import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import "./components.css";
import "./home.css";
import "./pages.css";
import "./premium.css";
import "./navigation.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { RevealObserver } from "@/components/layout/RevealObserver";
import { Logo } from "@/components/layout/Logo";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { DEMO_MODE, SITE_URL } from "@/lib/config";
import { getArticles } from "@/lib/content";
import { getDir, defaultLocale, t } from "@/lib/i18n";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "JadLabs — Agence de communication & digitalisation au Maroc",
    template: "%s — JadLabs",
  },
  description: site.description,
  applicationName: "JadLabs",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    siteName: "JadLabs",
    title: "JadLabs — Des idées qui créent de l’impact",
    description: site.description,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  // Preview / demo builds must never be indexed.
  robots: DEMO_MODE ? { index: false, follow: false } : { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0c1014",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "JadLabs",
  url: SITE_URL,
  logo: `${SITE_URL}/brand/jadlabs-logo-original.png`,
  description: site.description,
  areaServed: "MA",
  sameAs: site.socialLinks.map((s) => s.href),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const showInsights = getArticles().length > 0;
  return (
    <html lang={defaultLocale} dir={getDir(defaultLocale)} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body>
        <a href="#contenu" className="skip-link">
          {t.nav.skip}
        </a>
        {DEMO_MODE ? (
          <p className="demo-banner" role="note">
            {t.common.demoBanner}
          </p>
        ) : null}
        <SiteHeader logo={<Logo height={76} priority />} services={services.map(({ slug, name }) => ({ slug, name }))} showInsights={showInsights} />
        <main id="contenu" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter showInsights={showInsights} />
        <RevealObserver />
      </body>
    </html>
  );
}
