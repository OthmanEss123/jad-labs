import type { fr } from "./fr";

/**
 * DRAFT English UI strings — NOT validated by JadLabs and NOT exposed in routes.
 * Editorial content (services, projects…) has no English version yet.
 */
export const en: typeof fr = {
  nav: {
    home: "Home",
    projects: "Work",
    services: "Expertise",
    lab: "The Lab",
    agency: "Agency",
    insights: "Insights",
    contact: "Contact",
    cta: "Start a project",
    menu: "Menu",
    close: "Close menu",
    main: "Main navigation",
    allServices: "All expertise",
    skip: "Skip to content",
  },
  common: {
    demo: "Demo",
    demoBanner: "Demo mode — projects, visuals, articles and placeholders shown are fictitious and not published in production.",
    viewProject: "View project",
    allProjects: "See all work",
    previous: "Previous",
    next: "Next",
    readMore: "Read",
    backToProjects: "All work",
    noMetrics: "No metrics are published: figures are only shown once data, period and source are validated.",
  },
  form: {
    name: "Full name",
    company: "Company",
    email: "Work email",
    phone: "Phone",
    service: "Main need",
    budget: "Indicative budget",
    timeline: "Timeline",
    message: "Your brief",
    consent: "I agree that JadLabs may use this information to answer my request.",
    optional: "optional",
    submit: "Send brief",
    submitting: "Sending…",
    success: "Thank you, your brief has been sent.",
    notConfigured: "Preview: form delivery is not configured on this server. Your message was not sent.",
    networkError: "Connection failed. Your message was not sent.",
    serverError: "A server error occurred. Your message was not sent.",
    rateLimited: "Too many attempts. Please wait a few minutes.",
    fixErrors: "Please fix the highlighted fields.",
  },
};
