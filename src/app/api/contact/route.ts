import { NextResponse } from "next/server";
import { escapeHtml, isLikelySpam, normalizeBrief, validateBrief, type BriefInput } from "@/lib/brief";
import { services } from "@/content/services";

/**
 * POST /api/contact — server-side validation + delivery.
 * Delivery (first configured wins):
 *   1. Resend: RESEND_API_KEY + CONTACT_TO_EMAIL + CONTACT_FROM_EMAIL
 *   2. Webhook: CONTACT_WEBHOOK_URL (+ optional CONTACT_WEBHOOK_SECRET sent as Bearer)
 * Nothing configured → 503 { status: "not_configured" } (the UI says so; nothing is pretended).
 * Success (200 { ok: true }) is returned ONLY after the provider confirmed the request.
 */

// Best-effort in-memory rate limit (per server instance). Use a shared store (Redis/Upstash) at scale.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(key: string, now = Date.now()) {
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) hits.clear();
  return list.length > MAX_PER_WINDOW;
}

function render(b: BriefInput) {
  const rows: [string, string][] = [
    ["Nom", b.name],
    ["Entreprise", b.company || "—"],
    ["Email", b.email],
    ["Téléphone", b.phone || "—"],
    ["Besoin", b.service],
    ["Budget", b.budget || "Non précisé"],
    ["Calendrier", b.timeline || "Non précisé"],
  ];
  const text = `${rows.map(([k, v]) => `${k} : ${v}`).join("\n")}\n\nBrief :\n${b.message}`;
  const html = `<h2>Nouveau brief — site JadLabs</h2><table>${rows
    .map(([k, v]) => `<tr><td><strong>${escapeHtml(k)}</strong></td><td>${escapeHtml(v)}</td></tr>`)
    .join("")}</table><p><strong>Brief :</strong></p><p>${escapeHtml(b.message).replace(/\n/g, "<br>")}</p>`;
  return { text, html };
}

async function deliver(b: BriefInput): Promise<"sent" | "not_configured" | "failed"> {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, CONTACT_WEBHOOK_URL, CONTACT_WEBHOOK_SECRET } = process.env;
  const { text, html } = render(b);
  const signal = AbortSignal.timeout(10_000);

  if (RESEND_API_KEY && CONTACT_TO_EMAIL && CONTACT_FROM_EMAIL) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL.split(",").map((s) => s.trim()),
        reply_to: b.email,
        subject: `Nouveau brief : ${b.service} — ${b.name}`,
        text,
        html,
      }),
      signal,
    });
    return res.ok ? "sent" : "failed";
  }

  if (CONTACT_WEBHOOK_URL) {
    const res = await fetch(CONTACT_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(CONTACT_WEBHOOK_SECRET ? { Authorization: `Bearer ${CONTACT_WEBHOOK_SECRET}` } : {}),
      },
      body: JSON.stringify({ source: "jadlabs-website", receivedAt: new Date().toISOString(), brief: { ...b, website: undefined }, text }),
      signal,
    });
    return res.ok ? "sent" : "failed";
  }

  return "not_configured";
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ ok: false, status: "rate_limited" }, { status: 429 });
  }

  const contentType = req.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ ok: false, status: "unsupported_media_type" }, { status: 415 });
  }

  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return NextResponse.json({ ok: false, status: "invalid_json" }, { status: 400 });
  }

  const brief = normalizeBrief(raw);
  const errors = validateBrief(brief, services.map((s) => s.name));
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, status: "invalid", errors }, { status: 422 });
  }
  if (isLikelySpam(brief)) {
    return NextResponse.json({ ok: false, status: "rejected" }, { status: 400 });
  }

  try {
    const result = await deliver(brief);
    if (result === "sent") return NextResponse.json({ ok: true });
    if (result === "not_configured") return NextResponse.json({ ok: false, status: "not_configured" }, { status: 503 });
    return NextResponse.json({ ok: false, status: "delivery_failed" }, { status: 502 });
  } catch {
    return NextResponse.json({ ok: false, status: "delivery_failed" }, { status: 502 });
  }
}
