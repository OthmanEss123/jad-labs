import { describe, expect, it } from "vitest";
import { escapeHtml, isLikelySpam, normalizeBrief, validateBrief, OTHER_SERVICE } from "../src/lib/brief";

const services = ["Stratégie & Conseil", "Digital & Web"];
const valid = {
  name: "Salma B.",
  company: "Exemple SARL",
  email: "Salma@Exemple.ma",
  phone: "+212 6 00 00 00 00",
  service: "Digital & Web",
  budget: "",
  timeline: "Flexible",
  message: "Nous souhaitons refondre notre site corporate avant l’été.",
  consent: true,
  website: "",
  startedAt: Date.now() - 60_000,
};

describe("normalizeBrief", () => {
  it("trims, lowercases email and coerces consent", () => {
    const b = normalizeBrief({ ...valid, name: "  Salma  ", consent: "on" });
    expect(b.name).toBe("Salma");
    expect(b.email).toBe("salma@exemple.ma");
    expect(b.consent).toBe(true);
  });
  it("handles garbage input safely", () => {
    const b = normalizeBrief(null);
    expect(b.name).toBe("");
    expect(b.consent).toBe(false);
    expect(b.startedAt).toBe(0);
  });
  it("caps very long fields", () => {
    expect(normalizeBrief({ message: "x".repeat(10_000) }).message.length).toBe(5000);
  });
});

describe("validateBrief", () => {
  it("accepts a complete brief", () => {
    expect(validateBrief(normalizeBrief(valid), services)).toEqual({});
  });
  it("accepts the 'other' service option", () => {
    expect(validateBrief(normalizeBrief({ ...valid, service: OTHER_SERVICE }), services)).toEqual({});
  });
  it("flags every required field on an empty form", () => {
    const e = validateBrief(normalizeBrief({}), services);
    expect(Object.keys(e).sort()).toEqual(["consent", "email", "message", "name", "service"]);
  });
  it("rejects unknown service, budget and malformed email/phone", () => {
    const e = validateBrief(normalizeBrief({ ...valid, service: "Hack", budget: "1 MAD", email: "nope", phone: "abc" }), services);
    expect(e.service && e.budget && e.email && e.phone).toBeTruthy();
  });
});

describe("isLikelySpam", () => {
  it("detects honeypot and too-fast submissions", () => {
    expect(isLikelySpam(normalizeBrief({ ...valid, website: "http://spam" }))).toBe(true);
    expect(isLikelySpam(normalizeBrief({ ...valid, startedAt: Date.now() - 500 }))).toBe(true);
    expect(isLikelySpam(normalizeBrief({ ...valid, startedAt: 0 }))).toBe(true);
    expect(isLikelySpam(normalizeBrief(valid))).toBe(false);
  });
});

describe("escapeHtml", () => {
  it("escapes markup", () => {
    expect(escapeHtml(`<script>alert("x")</script>&'`)).toBe("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;&amp;&#39;");
  });
});
