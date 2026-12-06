/**
 * Every project that has a case study page. The one list: the case study route
 * and the sitemap both read it, so a project added here appears in both.
 */
export const WORK_SLUGS = [
  "materia-prima",
  "fronton-king",
  // "bea-miranda", // hidden — re-enable later this year
  "binter-montajes-app",
  "dosxdosgrupoimagen-web",
  "dosxdos-montadores-app",
  "energia-solar-canarias",
  "galaga-agency-website",
  "reloj-laboral-galaga",
  "areco-web",
  "charpente-menuiserie-durand",
  "phoenix-on-the-beach",
  "halden",
  "cinder",
] as const

export type WorkSlug = (typeof WORK_SLUGS)[number]
