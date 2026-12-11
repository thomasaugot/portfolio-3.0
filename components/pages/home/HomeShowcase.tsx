"use client"
import { useSyncExternalStore } from "react"
import { useLocale, useTranslations } from "next-intl"
import { Shell } from "@/components/layout/Shell"
import { Button } from "@/components/ui/Button"
import { IPhoneMockup } from "@/components/ui/IPhoneMockup"
import { LaptopMockup } from "@/components/ui/LaptopMockup"
import { IconArrowOut, IconChevronDown } from "@/components/ui/Icons"
import { ParticleHeading } from "@/components/ui/ParticleHeading"
import { TechTag } from "@/components/ui/TechTag"
import {
  SHOWCASE_CASE_STUDY_SLUG,
  SHOWCASE_DOMAIN,
  SHOWCASE_FRAME_COUNT,
  SHOWCASE_LIVE_URL,
  SHOWCASE_NEXT_ID,
  SHOWCASE_TAGS,
} from "@/constants/showcase"
import { useScrollContext } from "@/contexts/ScrollContext"

/**
 * Scroll-driven sites, shown rather than described: while the browser frame is
 * pinned (GSAP pin: the root layout's overflow-x-hidden rules out CSS sticky), the reader's own scroll plays a recording of the Cinder site being
 * scrolled (utils/animations/showcase-scrub.ts drives the canvas).
 */
const NARROW = "(max-width: 767px)"
const subscribeNarrow = (cb: () => void) => {
  const mq = window.matchMedia(NARROW)
  mq.addEventListener("change", cb)
  return () => mq.removeEventListener("change", cb)
}

export function HomeShowcase() {
  // the same devices as the chapters below: a laptop, and on phones (where the film is a tall crop) a phone
  const narrow = useSyncExternalStore(subscribeNarrow, () => window.matchMedia(NARROW).matches, () => false)
  const t = useTranslations("home")
  const locale = useLocale()
  const { scrollToHash } = useScrollContext()

  // no rule on top: the work sequence header (HomeWorkIntro) sits right above
  return (
    <section id="showcase" data-chapter="cinder" className="pt-[clamp(48px,8vh,96px)] pb-[clamp(80px,12vh,160px)]">
      <Shell>
        <div data-showcase="row" className="grid grid-cols-[minmax(0,5fr)_minmax(0,9fr)] items-center gap-(--gutter) max-[900px]:grid-cols-1">
          <div>
            <div data-anim="section-head">
              <span data-anim="section-meta" className="font-mono text-xs text-text-subtle">
                {t("sections.showcase_meta")}
              </span>
              <ParticleHeading className="mt-[clamp(1rem,2.5vh,1.5rem)] font-display font-semibold tracking-tight text-[clamp(2.25rem,min(4.6vw,7.2vh),4.75rem)] leading-[0.95]">
                {t("sections.showcase_title")}
              </ParticleHeading>
            </div>
            <p className="mt-[clamp(1rem,3vh,2rem)] max-w-[46ch] text-text-muted text-md leading-[1.6]">{t("showcase.sub")}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {SHOWCASE_TAGS.map((tag) => (
                <TechTag key={tag} tag={tag} />
              ))}
            </div>
            <div className="mt-[clamp(1.25rem,4vh,2.5rem)] flex flex-wrap gap-3">
              <Button variant="filled" href={SHOWCASE_LIVE_URL} target="_blank" rel="noopener noreferrer">
                {t("showcase.cta_demo")}
                <IconArrowOut size={14} />
              </Button>
              <Button variant="outlined" href={`/${locale}/work/${SHOWCASE_CASE_STUDY_SLUG}`}>
                {t("showcase.cta_case")}
              </Button>
            </div>
            <p className="mt-[clamp(1rem,3vh,2rem)] flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-text-subtle">
              {t("showcase.concept")}
              <a href={SHOWCASE_LIVE_URL} target="_blank" rel="noopener noreferrer" className="keyboard-focus-ring inline-flex items-center gap-1 text-text transition-colors duration-200 hover:text-primary">
                {SHOWCASE_DOMAIN}
                <IconArrowOut size={13} />
              </a>
            </p>
          </div>

          <div className="max-[900px]:mt-12">
            <figure data-showcase="stage">
              {narrow ? (
                <IPhoneMockup className="mx-auto w-[min(100%,calc((100svh-210px)*0.46))]">
                  <canvas data-showcase="canvas" className="absolute inset-0 h-full w-full" role="img" aria-label={t("showcase.canvas_label")} />
                </IPhoneMockup>
              ) : (
                <LaptopMockup>
                  <canvas data-showcase="canvas" className="absolute inset-0 h-full w-full" role="img" aria-label={t("showcase.canvas_label")} />
                </LaptopMockup>
              )}
              <figcaption className="mt-5 flex items-baseline justify-between gap-6 font-mono text-xs text-text-subtle max-md:flex-col max-md:gap-2 max-md:pr-16">
                <span>{t("showcase.caption")}</span>
                <span className="flex shrink-0 items-baseline gap-5">
                  {/* the pin holds the page for the length of the film: a way past it for readers in a hurry */}
                  <button
                    type="button"
                    onClick={() => scrollToHash(SHOWCASE_NEXT_ID)}
                    className="keyboard-focus-ring inline-flex cursor-pointer items-center gap-1.5 text-text transition-colors duration-200 hover:text-primary"
                  >
                    {t("showcase.skip")}
                    <IconChevronDown size={13} className="translate-y-px" />
                  </button>
                  <span data-showcase="frame" className="tabular-nums" aria-hidden="true">
                    001 / {String(SHOWCASE_FRAME_COUNT).padStart(3, "0")}
                  </span>
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </Shell>
    </section>
  )
}
