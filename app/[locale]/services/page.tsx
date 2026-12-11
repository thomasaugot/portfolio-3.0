import type { Metadata } from "next"
import { ServicesPageClient } from "@/components/pages/services/ServicesPageClient"
import { ServicesJsonLd } from "@/components/seo/ServicesJsonLd"
import { buildMetadata, SERVICES_SEO, type Locale } from "@/lib/seo"

const toLocale = (locale: string): Locale =>
  (["en", "fr", "es"] as const).includes(locale as Locale) ? (locale as Locale) : "en"

export function generateStaticParams() {
  return [{ locale: "en" }, { locale: "fr" }, { locale: "es" }]
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = toLocale((await params).locale)
  const { title, description } = SERVICES_SEO[locale]
  return buildMetadata({ locale, title, description, path: "/services" })
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  return (
    <>
      <ServicesJsonLd locale={toLocale((await params).locale)} />
      <ServicesPageClient />
    </>
  )
}
