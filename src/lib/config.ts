/**
 * Runtime / build configuration. NEXT_PUBLIC_* values are inlined at build time.
 *
 * DEMO MODE
 *  - explicit: NEXT_PUBLIC_DEMO_MODE="true" | "false"
 *  - default: ON in development, OFF in production builds.
 * In demo mode, fictional demonstration content is shown with visible labels,
 * a preview banner is displayed and search engines are asked not to index.
 * In production mode, every non-validated section is hidden.
 */
const rawDemo = process.env.NEXT_PUBLIC_DEMO_MODE;
export const DEMO_MODE: boolean =
  rawDemo === "true" ? true : rawDemo === "false" ? false : process.env.NODE_ENV !== "production";

export const SITE_URL: string = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

const E164 = /^\+[1-9]\d{7,14}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Public contact email — shown only when it is a syntactically valid address. */
export const CONTACT_EMAIL: string | null =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL && EMAIL.test(process.env.NEXT_PUBLIC_CONTACT_EMAIL)
    ? process.env.NEXT_PUBLIC_CONTACT_EMAIL
    : null;

/** WhatsApp number in E.164 (e.g. +2126XXXXXXXX). Hidden unless valid AND explicitly confirmed. */
export const WHATSAPP_E164: string | null =
  process.env.NEXT_PUBLIC_WHATSAPP_E164 &&
  E164.test(process.env.NEXT_PUBLIC_WHATSAPP_E164) &&
  process.env.NEXT_PUBLIC_WHATSAPP_CONFIRMED === "true"
    ? process.env.NEXT_PUBLIC_WHATSAPP_E164
    : null;

export function whatsappLink(message?: string): string | null {
  if (!WHATSAPP_E164) return null;
  const n = WHATSAPP_E164.replace("+", "");
  return `https://wa.me/${n}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}
