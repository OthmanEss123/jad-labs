/**
 * Shared brief validation — used by the client form (instant feedback)
 * and re-run on the server (source of truth). No external dependency.
 */
export const BUDGETS = ["À définir", "Moins de 30 000 MAD", "30 000 – 80 000 MAD", "80 000 – 200 000 MAD", "Plus de 200 000 MAD"] as const;
export const TIMELINES = ["Dès que possible", "Dans 1 à 3 mois", "Dans 3 à 6 mois", "Flexible"] as const;
export const OTHER_SERVICE = "Autre / je ne sais pas encore";

export interface BriefInput {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  consent: boolean;
  /** Honeypot — must stay empty. */
  website: string;
  /** Epoch ms when the form was rendered (anti-bot timing). */
  startedAt: number;
}

export type BriefErrors = Partial<Record<keyof BriefInput, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s.-]{6,20}$/;

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export function normalizeBrief(raw: unknown): BriefInput {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  return {
    name: str(r.name, 120),
    company: str(r.company, 160),
    email: str(r.email, 200).toLowerCase(),
    phone: str(r.phone, 30),
    service: str(r.service, 120),
    budget: str(r.budget, 60),
    timeline: str(r.timeline, 60),
    message: str(r.message, 5000),
    consent: r.consent === true || r.consent === "true" || r.consent === "on",
    website: str(r.website, 200),
    startedAt: typeof r.startedAt === "number" ? r.startedAt : Number(r.startedAt) || 0,
  };
}

export function validateBrief(b: BriefInput, allowedServices: string[]): BriefErrors {
  const e: BriefErrors = {};
  if (b.name.length < 2) e.name = "Indiquez votre nom (2 caractères minimum).";
  if (!EMAIL.test(b.email)) e.email = "Indiquez une adresse email valide.";
  if (b.phone && !PHONE.test(b.phone)) e.phone = "Le numéro de téléphone semble invalide.";
  if (![...allowedServices, OTHER_SERVICE].includes(b.service)) e.service = "Choisissez un besoin dans la liste.";
  if (b.budget && !(BUDGETS as readonly string[]).includes(b.budget)) e.budget = "Choisissez un budget dans la liste.";
  if (b.timeline && !(TIMELINES as readonly string[]).includes(b.timeline)) e.timeline = "Choisissez un calendrier dans la liste.";
  if (b.message.length < 20) e.message = "Décrivez votre projet en quelques phrases (20 caractères minimum).";
  if (!b.consent) e.consent = "Votre accord est nécessaire pour traiter la demande.";
  return e;
}

/** Returns true when the submission looks automated. */
export function isLikelySpam(b: BriefInput, now = Date.now()): boolean {
  if (b.website) return true;
  if (!b.startedAt) return true;
  const elapsed = now - b.startedAt;
  return elapsed < 3000 || elapsed > 1000 * 60 * 60 * 24;
}

export function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}
