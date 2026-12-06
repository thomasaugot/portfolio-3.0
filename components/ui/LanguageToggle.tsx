"use client"

import { useCallback } from "react"
import { usePathname, useRouter } from "next/navigation"
import { useTranslationContext } from "@/contexts/TranslationContext"
import { routeTranslations, type Language } from "@/config/i18n.config"

const LOCALES: Language[] = ["en", "fr", "es"]

interface Props {
  /** Extra classes for the container (e.g. layout tweaks per context). */
  className?: string
  /** Called after a language is selected — e.g. to close the mobile menu. */
  onSelect?: () => void
}

/**
 * Same page in another locale: keeps every path segment (the first one may be a
 * translated route name), the query string and the hash. Navigation goes through
 * the router only, so the layout is re-fetched with the new messages.
 */
function useSwitchLocale(current: Language) {
  const router = useRouter()
  const pathname = usePathname()

  return useCallback((lang: Language) => {
    if (lang === current) return
    const segments = pathname.split("/").filter(Boolean)
    const rest = LOCALES.includes(segments[0] as Language) ? segments.slice(1) : segments
    if (rest[0]) {
      const reverse = Object.entries(routeTranslations[current] ?? {}).find(([, translated]) => translated === rest[0])
      const canonical = reverse?.[0] ?? rest[0]
      rest[0] = routeTranslations[lang]?.[canonical] ?? canonical
    }
    const { search, hash } = window.location
    const target = `/${[lang, ...rest].join("/")}${search}${hash}`
    document.documentElement.lang = lang
    try { localStorage.setItem("preferred-language", lang) } catch { /* private mode */ }
    router.push(target, { scroll: false })
  }, [current, pathname, router])
}

export function LanguageToggle({ className = "", onSelect }: Props) {
  const { language } = useTranslationContext()
  const switchLocale = useSwitchLocale(language)

  return (
    <div
      className={`lang-toggle inline-flex border border-border-2 text-[11px] tracking-[0.08em]${className ? ` ${className}` : ""}`}
      role="group"
      aria-label="Language selector"
    >
      {LOCALES.map((lang) => (
        <button
          key={lang}
          onClick={() => { switchLocale(lang); onSelect?.() }}
          className={[
            "bg-transparent border-0 text-text-muted py-[7px] px-[9px] font-mono text-[11px] cursor-pointer inline-flex items-center justify-center",
            "min-h-10 min-w-10 max-[900px]:min-h-11 max-[900px]:min-w-11 pointer-coarse:min-h-11 pointer-coarse:min-w-11",
            "transition-[color,background] duration-fast ease-out keyboard-focus-ring",
            language === lang ? "active" : "hover:text-text",
          ].join(" ")}
          aria-current={language === lang ? "true" : undefined}
          aria-label={`Switch to ${lang.toUpperCase()}`}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
