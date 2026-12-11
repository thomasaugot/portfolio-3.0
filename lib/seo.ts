import type { Metadata } from "next"
import { appConfig } from "@/config/app.config"

export const SITE_URL  = appConfig.siteUrl
export const SITE_NAME = "Thomas Augot"

export type Locale = "en" | "fr" | "es"
export const LOCALES: Locale[] = ["en", "fr", "es"]

// ─── Per-locale SEO copy ────────────────────────────────────────────────
// Each locale targets its primary geographic market. Equal weight all three.

// The home titles carry the words a client types ("desarrollador web", "Canarias"), not the
// stack: nobody looking for a website searches for "full-stack" or "React". Name goes last.
export const HOME_SEO: Record<Locale, { title: string; description: string; ogTitle: string }> = {
  en: {
    title: "Web developer in the Canary Islands | Thomas Augot",
    description:
      "I build websites, web apps and mobile apps for businesses in Fuerteventura, the Canary Islands and beyond. Fixed price, from €1,500. Reply within 24h.",
    ogTitle: "Web developer in the Canary Islands | Thomas Augot",
  },
  fr: {
    title: "Développeur web freelance aux Canaries | Thomas Augot",
    description:
      "Création de sites web et d'applications web et mobiles pour les entreprises, aux Canaries et en France. Prix fixe, dès 1 500 €. Réponse sous 24 h.",
    ogTitle: "Développeur web freelance aux Canaries | Thomas Augot",
  },
  es: {
    title: "Desarrollador web en Canarias | Webs y apps | Thomas Augot",
    description:
      "Diseño y desarrollo páginas web, aplicaciones web y apps móviles para empresas en Fuerteventura y toda Canarias. Precio cerrado, desde 1.500 €.",
    ogTitle: "Desarrollador web en Canarias | Thomas Augot",
  },
}

export const BLOG_SEO: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "Blog — Notes on shipping software",
    description: "Long-form notes on Next.js, React, full-stack architecture, and lessons from shipping real production code.",
  },
  fr: {
    title: "Blog — Notes sur la livraison de logiciels",
    description: "Articles longs sur Next.js, React, architecture full-stack, et leçons tirées de la mise en production de vrai code.",
  },
  es: {
    title: "Blog — Notas sobre desarrollo de software",
    description: "Artículos largos sobre Next.js, React, arquitectura full-stack y lecciones de poner código real en producción.",
  },
}

export const WORK_SEO: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "Websites and apps for businesses: my projects",
    description: "Selected full-stack projects — production web apps, mobile apps, dashboards, and corporate sites shipped end-to-end.",
  },
  fr: {
    title: "Sites web et applications : mes projets",
    description: "Sélection de projets full-stack — applications web et mobiles en production, dashboards et sites corporate livrés de bout en bout.",
  },
  es: {
    title: "Páginas web y apps a medida: mis proyectos",
    description: "Selección de proyectos full-stack — aplicaciones web y móviles en producción, dashboards y sitios corporativos entregados de extremo a extremo.",
  },
}

export const SERVICES_SEO: Record<Locale, { title: string; description: string }> = {
  en: {
    title: "Websites, web apps and mobile apps: services",
    description: "Websites your team edits itself, web apps, iPhone and Android apps, brand activations and scroll-driven sites. Fixed price, websites from €1,500.",
  },
  fr: {
    title: "Création de sites web et d'applications : services",
    description: "Sites que votre équipe modifie elle-même, applications web, applis iPhone et Android, activations de marque. Prix ferme, sites dès 1 500 €.",
  },
  es: {
    title: "Diseño web y desarrollo de apps: servicios",
    description: "Webs que tu equipo edita por su cuenta, aplicaciones web, apps para iPhone y Android y activaciones de marca. Precio cerrado, webs desde 1.500 €.",
  },
}

// ─── Builders ────────────────────────────────────────────────────────────

const OG_LOCALE: Record<Locale, string> = { en: "en_US", fr: "fr_FR", es: "es_ES" }

export function languageAlternates(path: string = "") {
  // Path should start with "/" or be empty (home).
  const norm = path === "" || path === "/" ? "" : path
  const languages: Record<string, string> = {}
  LOCALES.forEach((l) => {
    languages[l] = `${SITE_URL}/${l}${norm}`
  })
  return {
    canonical: `${SITE_URL}/${"en"}${norm}`,
    languages: { ...languages, "x-default": `${SITE_URL}/en${norm}` },
  }
}

interface BuildOptions {
  locale: Locale
  title: string
  description: string
  path?: string             // route after locale, e.g. "/work" or "/work/foo"
  ogTitle?: string
  ogImage?: string
}

export function buildMetadata({ locale, title, description, path = "", ogTitle, ogImage = "/og-image.jpg" }: BuildOptions): Metadata {
  const url = `${SITE_URL}/${locale}${path === "" || path === "/" ? "" : path}`
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        LOCALES.map((l) => [l, `${SITE_URL}/${l}${path === "" || path === "/" ? "" : path}`])
          .concat([["x-default", `${SITE_URL}/en${path === "" || path === "/" ? "" : path}`]])
      ),
    },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      url,
      title: ogTitle ?? title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: ogTitle ?? title }],
      siteName: SITE_NAME,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle ?? title,
      description,
      images: [ogImage],
    },
  }
}
