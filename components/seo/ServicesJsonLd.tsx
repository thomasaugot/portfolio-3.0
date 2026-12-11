import en from "@/locales/en/services.json"
import es from "@/locales/es/services.json"
import fr from "@/locales/fr/services.json"
import { serializeJsonLd } from "@/lib/json-ld"
import { SITE_URL, type Locale } from "@/lib/seo"

const COPY = { en, fr, es }

// The services on the page, as Google reads them: same names and descriptions as on screen.
export function ServicesJsonLd({ locale }: { locale: Locale }) {
  const { services } = COPY[locale]
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": services.map((s, i) => ({
      "@type": "ListItem",
      "position": i + 1,
      "item": {
        "@type": "Service",
        "name": s.title,
        "description": `${s.line} ${s.products.join(", ")}.`,
        "url": `${SITE_URL}/${locale}/services#${s.id}`,
        "provider": { "@id": `${SITE_URL}/#person` },
      },
    })),
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
}
