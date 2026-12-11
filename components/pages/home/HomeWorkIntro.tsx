"use client"
import { useTranslations } from "next-intl"
import { Shell } from "@/components/layout/Shell"
import { ParticleHeading } from "@/components/ui/ParticleHeading"

/**
 * The header of the work sequence (Cinder, Hola Cracovia, Montadores, Phoenix on the Beach).
 * Without it the first film starts with no context. Same header as every other home section
 * (meta on the left, title on the right, same sizes); the Cinder showcase follows with no rule between.
 */
export function HomeWorkIntro() {
  const t = useTranslations("home.work_intro")

  return (
    <section id="built" className="section-rule pt-[clamp(80px,12vh,160px)]">
      <Shell>
        <div data-anim="section-head" className="grid grid-cols-[1fr_2fr] gap-(--gutter) items-end max-[720px]:grid-cols-1 max-[720px]:gap-4">
          <span data-anim="section-meta" className="font-mono text-xs text-text-subtle">{t("meta")}</span>
          <ParticleHeading className="font-display font-semibold tracking-tight text-[clamp(2.5rem,5.4vw,5.5rem)] leading-[0.95]">{t("title")}</ParticleHeading>
        </div>
      </Shell>
    </section>
  )
}
