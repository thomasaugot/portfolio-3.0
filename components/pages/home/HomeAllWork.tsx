"use client"
import { useLocale, useTranslations } from "next-intl"
import { Shell } from "@/components/layout/Shell"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { IconArrow } from "@/components/ui/Icons"

/**
 * The way out of the project chapters: the home shows four projects in depth,
 * this sends to the full list on /work.
 */
export function HomeAllWork() {
  const t = useTranslations("home")
  const locale = useLocale()

  return (
    <section id="work" className="pb-[clamp(80px,12vh,160px)]">
      <Shell>
        <TransitionLink
          href={`/${locale}/work`}
          className="group inline-flex flex-col gap-4 no-underline keyboard-focus-ring"
          data-cta_click="true"
          data-cta_text="All projects"
          data-cta_url={`/${locale}/work`}
        >
          <span className="font-mono text-xs text-text-subtle">{t("all_work.meta")}</span>
          <span className="block font-display font-semibold tracking-tight text-[clamp(2.25rem,5.4vw,5rem)] leading-[0.95] text-text transition-colors duration-normal ease-out group-hover:text-primary group-focus-visible:text-primary">
            {t("all_work.link")}{"\u00a0"}
            <span className="inline-block align-middle text-[0.7em] transition-transform duration-[0.35s] ease-snappy group-hover:translate-x-2 group-focus-visible:translate-x-2">
              <IconArrow />
            </span>
          </span>
          <span className="max-w-[48ch] text-text-muted text-md leading-[1.6]">{t("all_work.note")}</span>
        </TransitionLink>
      </Shell>
    </section>
  )
}
