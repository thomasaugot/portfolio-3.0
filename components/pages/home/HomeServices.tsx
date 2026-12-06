"use client"
import { ParticleHeading } from "@/components/ui/ParticleHeading"
import { TechTag } from "@/components/ui/TechTag"
import { useTranslations } from "next-intl"
import { Shell } from "@/components/layout/Shell"
import { WireOutline } from "@/components/ui/WireOutline"

interface Service {
  n: string
  t: string
  d: string
  tags: string[]
  /** in-page anchor for a service with its own section, e.g. #showcase */
  href?: string
}

export function HomeServices() {
  const t = useTranslations("home")
  const services = t.raw("services") as Service[]
  const cols = 2

  return (
    <section id="services" className="section-rule py-[clamp(80px,12vh,160px)]">
      <Shell>
        <div data-anim="section-head" className="grid grid-cols-[1fr_2fr] gap-(--gutter) mb-14 items-end max-[720px]:grid-cols-1 max-[720px]:gap-4">
          <span data-anim="section-meta" className="font-mono text-[12px] text-text-subtle">{t("sections.services_meta")}</span>
          <ParticleHeading className="font-display font-semibold tracking-tight text-[clamp(2.5rem,5.4vw,5.5rem)] leading-[0.95]">{t("sections.services_title")}</ParticleHeading>
        </div>

        <div className="grid grid-cols-2 gap-0 border border-border max-[720px]:grid-cols-1">
          {services.map((svc, idx) => {
            const isLastCol = (idx + 1) % cols === 0
            const isLastRow = idx >= services.length - cols
            return (
              <div
                key={svc.t}
                data-anim="service-card"
                className={[
                  "service-card",
                  isLastCol ? "border-r-0" : "",
                  isLastRow ? "border-b-0" : "",
                ].join(" ")}
              >
                <WireOutline />
                <div aria-hidden="true" className="h-3.5 mb-6" />
                <h3 className="font-display text-[28px] font-semibold tracking-[-0.02em] mb-3.5 text-text">
                  {svc.href ? (
                    <a href={svc.href} className="keyboard-focus-ring after:absolute after:inset-0 after:content-['']">
                      {svc.t}
                    </a>
                  ) : (
                    svc.t
                  )}
                </h3>
                <p className="text-text-muted mb-6 flex-1 max-w-110 text-[16px] leading-[1.6]">{svc.d}</p>
                <div className="flex flex-wrap gap-2 pb-1 pr-1">
                  {svc.tags.map((tag) => (
                    <TechTag key={tag} tag={tag} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Shell>
    </section>
  )
}
