"use client"

import { useEffect, useRef, useState } from "react"
import { useTranslations, useLocale } from "next-intl"
import { usePageReady } from "@/hooks/usePageReady"
import { PROJECTS } from "@/data/projects"
import { WebMockup, MobileMockup } from "@/components/ui/ProjectMockup"
import { VideoMockup } from "@/components/ui/VideoMockup"
import { IconArrowOut } from "@/components/ui/Icons"
import { ParticleHeading } from "@/components/ui/ParticleHeading"
import { trackProjectClick } from "@/utils/gtm-events"
import { TransitionLink } from "@/components/ui/TransitionLink"

interface WorkItem { slug: string; tag: string; type: string }

const LIVE = "inline-flex items-center gap-1 font-mono text-xs text-text no-underline transition-colors duration-200 hover:text-primary keyboard-focus-ring"

/**
 * The work index: a stage that holds the project in its device, as large as the window
 * allows, and beside it the list, which is the page itself. The project crossing the middle
 * of the window is the one on stage, so the page works by scrolling alone; hover and
 * keyboard focus pick one too. Under 901px there is no stage: each project carries its own.
 */
export function WorkPageClient() {
  usePageReady()
  const t = useTranslations("home")
  const locale = useLocale()
  const workItems = t.raw("work") as WorkItem[]
  const workBySlug = Object.fromEntries(workItems.map((w) => [w.slug, w]))
  const [active, setActive] = useState(PROJECTS[0])
  const listRef = useRef<HTMLDivElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  // the stage stays in the window until the list ends, then leaves with it
  const [parked, setParked] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    const list = listRef.current
    if (!list) return
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting)
        const project = hit && PROJECTS.find((p) => p.slug === (hit.target as HTMLElement).dataset.slug)
        if (project) setActive(project)
      },
      { rootMargin: "-46% 0px -46% 0px" },
    )
    list.querySelectorAll("[data-slug]").forEach((el) => io.observe(el))
    const onScroll = () => {
      const wrap = wrapRef.current
      if (wrap) setParked(wrap.getBoundingClientRect().bottom <= window.innerHeight)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      io.disconnect()
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return (
    <div ref={wrapRef} className="relative flex pt-[60px]">

      {/* ── Stage: the active project in its device ── */}
      <div aria-hidden="true" className="w-[56%] shrink-0 max-[900px]:hidden" />
      <div className={`left-0 h-[calc(100svh-60px)] w-[56%] overflow-hidden bg-surface-2 max-[900px]:hidden ${parked ? "absolute bottom-0" : "fixed top-[60px]"}`}>
        <div className="absolute inset-0 pointer-events-none z-10 bg-[repeating-linear-gradient(45deg,rgba(212,255,58,0.007)_0_12px,transparent_12px_24px)]" />

        {PROJECTS.map((p, i) => (
          <div
            key={p.slug}
            aria-hidden={active.slug !== p.slug}
            className={`absolute inset-0 px-10 pt-6 pb-24 transition-[opacity,transform] duration-500 ease-out ${active.slug === p.slug ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`}
          >
            {p.video ? (
              <VideoMockup project={{ ...p, video: p.video }} active={active.slug === p.slug} nearby={Math.abs(i - PROJECTS.indexOf(active)) <= 1} />
            ) : p.kind === "mobile" ? (
              <MobileMockup mobile={p.cover} mobile2={p.cover2} priority={p.slug === PROJECTS[0].slug} />
            ) : (
              <WebMockup desktop={p.cover} mobile={p.mobileCover} sizes="56vw" priority={p.slug === PROJECTS[0].slug} />
            )}
          </div>
        ))}

        <div className="absolute bottom-0 left-0 right-0 z-20 flex flex-wrap items-center gap-x-6 gap-y-2 px-10 pb-8">
          <span className="font-mono text-xs text-text-muted">{active.client}</span>
          {active.href && (
            <a href={active.href} target="_blank" rel="noopener noreferrer" aria-label={`${active.client} live site (opens in new tab)`} className={LIVE}>
              {active.domain}<IconArrowOut size={13} />
            </a>
          )}
          {active.href2 && active.domain2 && (
            <a href={active.href2} target="_blank" rel="noopener noreferrer" aria-label={`${active.client} live app (opens in new tab)`} className={LIVE}>
              {active.domain2}<IconArrowOut size={13} />
            </a>
          )}
        </div>
      </div>

      {/* ── The list: the page itself ── */}
      <div className="min-w-0 flex-1 px-gutter pb-[clamp(80px,14vh,180px)]">
        <header className="pt-10 pb-[clamp(2.5rem,7vh,5rem)]">
          <TransitionLink
            href={`/${locale}`}
            className="text-body inline-flex items-center gap-2 font-mono text-text tracking-[0.08em] uppercase no-underline mb-10 py-2 px-3 border border-border bg-surface transition-colors hover:border-primary hover:text-primary keyboard-focus-ring"
          >
            {t("work_ui.back_home")}
          </TransitionLink>
          <ParticleHeading as="h1" className="font-display text-[clamp(44px,6.2vw,96px)] font-semibold tracking-[-0.04em] leading-[0.92] text-text">
            {t("work_ui.h1a")}<br />
            <span className="text-primary">{t("work_ui.h1b")}</span>
          </ParticleHeading>
          <span className="mt-5 block font-mono text-xs text-text-subtle">{t("work_ui.years")}</span>
        </header>

        <div ref={listRef} className="flex flex-col gap-[clamp(2rem,4.5vh,3.25rem)] max-[900px]:gap-14">
          {PROJECTS.map((p) => {
            const on = active.slug === p.slug
            const title = workBySlug[p.slug]?.tag ?? p.tag
            return (
              <TransitionLink
                key={p.slug}
                data-slug={p.slug}
                href={`/${locale}/work/${p.slug}`}
                aria-label={`View case study: ${title}, ${p.client}`}
                className="group block no-underline keyboard-focus-ring"
                onMouseEnter={() => setActive(p)}
                onFocus={() => setActive(p)}
                onClick={() => trackProjectClick(p.client, `/${locale}/work/${p.slug}`)}
              >
                {/* phones and tablets: the project's own stage */}
                <div className="relative mb-5 hidden aspect-[4/3] overflow-hidden border border-border bg-surface-2 max-[900px]:block">
                  {p.video ? (
                    <VideoMockup project={{ ...p, video: p.video }} size={p.kind === "mobile" ? "w-[30%]" : "relative w-[84%]"} />
                  ) : p.kind === "mobile" ? (
                    <MobileMockup mobile={p.cover} size="w-[30%]" />
                  ) : (
                    <WebMockup desktop={p.cover} mobile={p.mobileCover} size="relative w-[84%]" sizes="84vw" />
                  )}
                </div>

                <p className={`font-display text-[clamp(24px,2.7vw,42px)] font-semibold tracking-[-0.03em] leading-[1.05] transition-colors duration-300 group-hover:text-primary max-[900px]:text-text ${on ? "text-text" : "text-text-subtle"}`}>
                  {title}
                </p>
                <p className={`mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs transition-colors duration-300 max-[900px]:text-text-muted ${on ? "text-text-muted" : "text-text-subtle"}`}>
                  <span>{p.client}</span>
                  <span>{workBySlug[p.slug]?.type ?? p.type}</span>
                  <span>{p.year}</span>
                </p>
              </TransitionLink>
            )
          })}
        </div>

        <div className="mt-[clamp(4rem,12vh,8rem)]">
          <p className="font-display text-[clamp(24px,2.7vw,42px)] font-semibold tracking-[-0.03em] leading-[1.05] text-text">{t("work_ui.footer_cta")}</p>
          <TransitionLink href={`/${locale}#contact`} className="mt-3 inline-block font-mono text-sm text-primary no-underline transition-opacity hover:opacity-75 keyboard-focus-ring">
            {t("work_ui.footer_link")}
          </TransitionLink>
        </div>
      </div>
    </div>
  )
}
