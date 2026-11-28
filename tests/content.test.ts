import { describe, expect, it } from "vitest";
import { getArticles, getProjects, getSocialItems, getTestimonials, getClients, getNextProject } from "../src/lib/content";
import { projects } from "../src/content/projects";
import { articles, clients, testimonials } from "../src/content/editorial";

describe("demo vs production visibility", () => {
  it("never exposes demo content when demo mode is off", () => {
    expect(getProjects(false).some((p) => p.demo)).toBe(false);
    expect(getArticles(false).some((a) => a.demo)).toBe(false);
    expect(getSocialItems(false).some((s) => s.demo)).toBe(false);
    expect(getTestimonials(false).some((t) => t.demo)).toBe(false);
  });
  it("shows demo content in demo mode", () => {
    expect(getProjects(true).length).toBeGreaterThan(0);
  });
  it("next project wraps around", () => {
    const list = getProjects(true);
    expect(getNextProject(list[list.length - 1].slug, true)?.slug).toBe(list[0].slug);
  });
});

describe("content integrity (no invented commercial facts)", () => {
  it("published projects carry no unverified metrics", () => {
    for (const p of projects) {
      for (const m of p.verifiedMetrics) {
        expect(m.period, `${p.slug} metric period`).toBeTruthy();
        expect(m.source, `${p.slug} metric source`).toBeTruthy();
      }
      if (p.demo) {
        expect(p.published).toBe(false);
        expect(p.client).toBeUndefined();
        expect(p.verifiedMetrics).toHaveLength(0);
      }
    }
  });
  it("only approved clients and testimonials can be shown", () => {
    expect(getClients().every((c) => c.approved)).toBe(true);
    expect(clients.length + testimonials.length).toBe(0);
  });
  it("demo articles are undated", () => {
    expect(articles.filter((a) => a.demo).every((a) => !a.publishedAt)).toBe(true);
  });
  it("project slugs are unique", () => {
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  });
});
