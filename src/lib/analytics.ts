/**
 * Consent-first analytics hook. No tracker is loaded by this project.
 * Events are dispatched as a DOM CustomEvent ("jadlabs:analytics") so that a
 * consented analytics integration can subscribe later without code changes.
 * Events: project_view, contact_start, form_success, whatsapp_click, showreel_open.
 */
export type AnalyticsEvent = "project_view" | "contact_start" | "form_success" | "whatsapp_click" | "showreel_open";

export function track(event: AnalyticsEvent, detail: Record<string, string> = {}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("jadlabs:analytics", { detail: { event, ...detail } }));
}
