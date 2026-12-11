"use client"

import { useRef } from "react"
import { useLocale, useTranslations } from "next-intl"
import { ServiceClip } from "@/components/pages/services/ServiceClip"
import { IconArrow } from "@/components/ui/Icons"
import { ParticleHeading } from "@/components/ui/ParticleHeading"
import { TransitionLink } from "@/components/ui/TransitionLink"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import { useHeroInteractions } from "@/hooks/useHeroInteractions"
import { usePageReady } from "@/hooks/usePageReady"
import { initServicesPage } from "@/utils/animations/services-page"

// price: only on the blocks with a fixed floor (websites); the others are quoted per project
// products: what can be asked for, each named the way clients search it (name) and what it does for them (how)
interface Product { name: string; how: string }
interface Service { id: string; title: string; price?: string; products: Product[]; line: string }

/**
 * /services: on the left, what this page is, the price rule and the way to start; it stays in place.
 * On the right, one sheet per service, as tall as the window: its name, what it is in plain words,
 * what can be asked for, and a recording of Thomas's own work doing exactly that, in his laptop or iPhone. Each sheet slides over the one before.
 */
export function ServicesPageClient() {
  usePageReady()
  useGSAPAnimations(() => ({ critical: [initServicesPage] }))
  const t = useTranslations("services")
  const locale = useLocale()
  const services = t.raw("services") as Service[]
  // the left intro gets the home hero's blueprint grid, lit where the cursor is (same hook, same styles)
  const introRef = useRef<HTMLDivElement>(null)
  useHeroInteractions(introRef)

  // -mb-20 cancels the footer's mt-20: the sheets run edge to edge, so the footer starts right under the last one
  return (
    <div data-anim="services" className="-mb-20 grid grid-cols-[42fr_58fr] pt-[72px] max-[900px]:grid-cols-1">
      <div ref={introRef} data-anim="services-intro" className="@container relative flex overflow-hidden h-[calc(100svh-72px)] min-h-[480px] flex-col justify-center gap-[clamp(20px,4vh,40px)] px-gutter max-[900px]:h-auto max-[900px]:min-h-0 max-[900px]:py-14">
        <div data-anim="hero-grid" aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />
        <div data-anim="hero-glow" aria-hidden="true" className="hero-glow pointer-events-none absolute left-0 top-0 opacity-50 will-change-transform" />
        <ParticleHeading as="h1" className="relative z-[1] flex flex-col font-display text-[clamp(2rem,min(5.4vw,10.8cqw),5.5rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
          <span>{t("h1a")}</span>
          <span className="text-primary">{t("h1b")}</span>
        </ParticleHeading>
        <p className="relative z-[1] m-0 max-w-[28em] text-[16px] leading-[1.6] text-text-muted">{t("intro")}</p>
        <TransitionLink href={`/${locale}#contact`} className="btn btn-filled group relative z-[1] inline-flex items-center gap-2.5 self-start whitespace-nowrap border border-primary bg-primary px-5.5 py-3.5 font-mono text-[16px] font-medium text-black no-underline transition-colors duration-200 hover:border-text hover:bg-text keyboard-focus-ring">
          {t("cta")}
          <IconArrow className="transition-transform duration-200 group-hover:translate-x-1" />
        </TransitionLink>
      </div>

      <div className="min-w-0">
        {services.map((service, i) => (
          <article
            key={service.id}
            id={service.id}
            data-anim="service-sheet"
            className={`relative flex flex-col overflow-hidden border-l border-t border-border p-[clamp(24px,3.4vw,64px)] min-[901px]:min-h-[calc(100svh-72px)] max-[900px]:border-l-0 ${i % 2 ? "bg-surface-2" : "bg-surface"}`}
          >
            {/* flex-1, not h-full: the sheet only has a min-height until GSAP pins it, and the scene must be as tall before and after */}
            <div data-anim="service-words" className="flex flex-1 origin-top flex-col">
              <h2 className="m-0 font-display text-[clamp(36px,4.6vw,84px)] font-semibold leading-[0.98] tracking-[-0.045em] text-text">{service.title}</h2>
              {service.price && <p className="mt-3 mb-0 font-mono text-[16px] font-medium text-text">{service.price}</p>}
              <p className="mt-4 mb-0 max-w-[38em] text-[16px] leading-[1.55] text-text-muted">{service.line}</p>
              <div className="mt-[clamp(22px,4.5vh,56px)] grid min-h-0 flex-1 grid-cols-[minmax(240px,44%)_1fr] gap-x-[clamp(16px,2vw,40px)] max-[900px]:grid-cols-1 max-[900px]:gap-y-9">
                <ul className="m-0 flex list-none flex-col gap-[clamp(6px,1.4vh,16px)] p-0">
                  {service.products.map((product) => (
                    <li key={product.name} className="flex flex-col gap-0.5">
                      <span className="text-[15px] leading-[1.3] text-primary">{product.name}</span>
                      <span className="text-[13px] leading-[1.4] text-text-muted">{product.how}</span>
                    </li>
                  ))}
                </ul>
                <div data-anim="service-scene" className="min-h-0 min-w-0 max-[900px]:h-[300px]"><ServiceClip id={service.id} /></div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
