import type { MetadataRoute } from "next"
import { SITE_URL, LOCALES } from "@/lib/seo"
import { getAllSlugs as getAllBlogSlugs, getPost as getBlogPost } from "@/lib/blog"
import { WORK_SLUGS } from "@/constants/work"

function alternates(path: string) {
  const norm = path === "" || path === "/" ? "" : path
  return Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}${norm}`]))
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const entries: MetadataRoute.Sitemap = []

  // Home — one entry per locale, each with hreflang alternates
  for (const locale of LOCALES) {
    entries.push({
      url: `${SITE_URL}/${locale}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: { languages: alternates("") },
    })
  }

  // Work index
  for (const locale of LOCALES) {
    entries.push({
      url: `${SITE_URL}/${locale}/work`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      alternates: { languages: alternates("/work") },
    })
  }

  // Services
  for (const locale of LOCALES) {
    entries.push({
      url: `${SITE_URL}/${locale}/services`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
      alternates: { languages: alternates("/services") },
    })
  }

  // Case studies
  for (const locale of LOCALES) {
    for (const slug of WORK_SLUGS) {
      entries.push({
        url: `${SITE_URL}/${locale}/work/${slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages: alternates(`/work/${slug}`) },
      })
    }
  }

  // Blog index
  for (const locale of LOCALES) {
    entries.push({
      url: `${SITE_URL}/${locale}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: { languages: alternates("/blog") },
    })
  }

  // Blog posts: one entry per language the post is really written in.
  for (const slug of getAllBlogSlugs()) {
    const written = LOCALES.filter((l) => getBlogPost(slug, l)?.locale === l)
    const languages = Object.fromEntries(written.map((l) => [l, `${SITE_URL}/${l}/blog/${slug}`]))
    for (const locale of written) {
      const post = getBlogPost(slug, locale)
      if (!post) continue
      entries.push({
        url: `${SITE_URL}/${locale}/blog/${slug}`,
        lastModified: new Date(post.date),
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: { languages },
      })
    }
  }

  return entries
}
