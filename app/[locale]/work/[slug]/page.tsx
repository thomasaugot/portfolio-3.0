import { getMessages } from "next-intl/server"
import { notFound } from "next/navigation"
import { WorkCaseStudy } from "@/components/pages/work/WorkCaseStudy"
import { buildMetadata, type Locale } from "@/lib/seo"
import type { Metadata } from "next"
import { WORK_SLUGS, type WorkSlug } from "@/constants/work"
import { getCaseStudyText } from "@/data/case-studies"

interface Props {
  params: Promise<{ locale: string; slug: string }>
}

export function generateStaticParams() {
  const locales = ["en", "fr", "es"]
  return locales.flatMap((locale) =>
    WORK_SLUGS.map((slug) => ({ locale, slug }))
  )
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params
  const safe: Locale = (["en", "fr", "es"] as const).includes(locale as Locale) ? (locale as Locale) : "en"
  const messages = await getMessages()
  const work = (messages as { home?: { work?: { client?: string; slug?: string; tag?: string; body?: string }[] } }).home?.work ?? []
  const item = work.find((w) => w.slug === slug)

  const client = item?.client ?? "Case study"
  const tag    = item?.tag    ?? ""
  const body   = item?.body   ?? ""

  const title = tag ? `${client} — ${tag}` : client
  const description = body
    ? body.slice(0, 158).trim() + (body.length > 158 ? "…" : "")
    : `Case study — ${client} by Thomas Augot, full-stack developer.`

  return buildMetadata({
    locale: safe,
    title,
    description,
    path: `/work/${slug}`,
    ogTitle: `${client} — case study`,
  })
}

export default async function WorkPage({ params }: Props) {
  const { locale, slug } = await params
  if (!WORK_SLUGS.includes(slug as WorkSlug)) notFound()
  const safe: Locale = (["en", "fr", "es"] as const).includes(locale as Locale) ? (locale as Locale) : "en"

  // The long text is picked here, on the server, so the browser only receives this project
  // in this language and not every project in all three.
  return <WorkCaseStudy slug={slug} study={getCaseStudyText(slug, safe)} />
}
