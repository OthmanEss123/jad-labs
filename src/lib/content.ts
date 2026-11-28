import { DEMO_MODE } from "./config";
import { projects } from "@/content/projects";
import { articles, clients, socialItems, testimonials } from "@/content/editorial";
import type { Project, ProjectCategory } from "@/content/types";

/** Visible = really published, or demo content while demo mode is on. */
const visible = <T extends { published?: boolean; demo?: boolean }>(item: T, demoMode = DEMO_MODE) =>
  (item.published === true && !item.demo) || (demoMode && item.demo === true);

export function getProjects(demoMode = DEMO_MODE): Project[] {
  return projects.filter((p) => visible(p, demoMode));
}

export function getProject(slug: string, demoMode = DEMO_MODE) {
  return getProjects(demoMode).find((p) => p.slug === slug);
}

export function getFeaturedProject(demoMode = DEMO_MODE) {
  const list = getProjects(demoMode);
  return list.find((p) => p.featured) ?? list[0];
}

export function getNextProject(slug: string, demoMode = DEMO_MODE) {
  const list = getProjects(demoMode);
  const i = list.findIndex((p) => p.slug === slug);
  if (i === -1 || list.length < 2) return undefined;
  return list[(i + 1) % list.length];
}

export function getProjectCategories(list: Project[]): ProjectCategory[] {
  return Array.from(new Set(list.flatMap((p) => p.categories)));
}

export function getArticles(demoMode = DEMO_MODE) {
  return articles.filter((a) => visible(a, demoMode));
}
export function getArticle(slug: string, demoMode = DEMO_MODE) {
  return getArticles(demoMode).find((a) => a.slug === slug);
}

export function getClients() {
  return clients.filter((c) => c.approved);
}

export function getTestimonials(demoMode = DEMO_MODE) {
  return testimonials.filter((t) => (t.approved && !t.demo) || (demoMode && t.demo));
}

export function getSocialItems(demoMode = DEMO_MODE) {
  return socialItems.filter((s) => !s.demo || demoMode);
}
