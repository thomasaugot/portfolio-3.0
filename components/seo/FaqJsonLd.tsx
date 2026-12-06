import en from "@/locales/en/home.json"
import fr from "@/locales/fr/home.json"
import es from "@/locales/es/home.json"
import type { Locale } from "@/lib/seo"
import { serializeJsonLd } from "@/lib/json-ld"

const FAQ: Record<Locale, { q: string; a: string }[]> = { en: en.faq, fr: fr.faq, es: es.faq }

// The same questions the home page shows, so Google and AI search can quote them.
export function FaqJsonLd({ locale }: { locale: Locale }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "inLanguage": locale,
    "mainEntity": FAQ[locale].map((item) => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": { "@type": "Answer", "text": item.a },
    })),
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
}
