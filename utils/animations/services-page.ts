import { gsap, ScrollTrigger } from "@/lib/gsap"
import { prefersReducedMotion } from "@/utils/animations/motionPrefs"

/**
 * /services, wide screens: the introduction stays in view, and every sheet holds its place while
 * the next one slides over it. Phones read the sheets one under the other.
 * Pinned with GSAP: position sticky does nothing here, html and body both hide overflow-x.
 */
export function initServicesPage() {
  const page = document.querySelector<HTMLElement>("[data-anim='services']")
  const intro = page?.querySelector<HTMLElement>("[data-anim='services-intro']")
  if (!page || !intro) return
  const still = prefersReducedMotion()

  const mm = gsap.matchMedia()
  // The page transition zooms <main> in (scale 1.04 to 1). Pins measured during that zoom keep the
  // zoomed size and snap back when it ends, so they are only built once the page has arrived.
  const main = document.getElementById("main-content")
  const arriving = main != null && getComputedStyle(main).transform !== "none" && getComputedStyle(main).transform !== "matrix(1, 0, 0, 1, 0, 0)"
  if (arriving) {
    const build = () => buildPins(mm, page, intro, still)
    window.addEventListener("page:entered", build, { once: true })
    return () => { window.removeEventListener("page:entered", build); mm.revert() }
  }
  buildPins(mm, page, intro, still)
  return () => mm.revert()
}

/** Wide screens: pins the introduction and stacks the sheets (see initServicesPage). */
function buildPins(mm: gsap.MatchMedia, page: HTMLElement, intro: HTMLElement, still: boolean) {
  mm.add("(min-width: 901px)", () => {
    const sheets = gsap.utils.toArray<HTMLElement>("[data-anim='service-sheet']", page)
    ScrollTrigger.create({ trigger: intro, start: "top 72px", endTrigger: page, end: "bottom bottom", pin: true, pinSpacing: false })
    // each scene climbs into place as its sheet arrives
    if (!still) sheets.slice(1).forEach((sheet) => {
      gsap.from(sheet.querySelector("[data-anim='service-scene']"), { y: 150, ease: "none", scrollTrigger: { trigger: sheet, start: "top 85%", end: "top 72px", scrub: true } })
    })
    sheets.slice(0, -1).forEach((sheet, i) => {
      // a sheet is at least as tall as the window; on short screens its list can make it taller,
      // then it holds by its bottom edge so it is read to the end before the next one covers it
      const holdAt = () => (sheet.offsetHeight > window.innerHeight - 72 ? "bottom bottom" : "top 72px")
      ScrollTrigger.create({ trigger: sheet, start: holdAt, endTrigger: page, end: "bottom bottom", pin: true, pinSpacing: false, invalidateOnRefresh: true })
      // the covered sheet sinks back a little while the next one arrives
      if (!still) gsap.to(sheet.querySelector("[data-anim='service-words']"), {
        scale: 0.94, opacity: 0.15, ease: "none",
        scrollTrigger: { trigger: sheets[i + 1], start: "top bottom", end: "top 72px", scrub: true },
      })
    })
  })

  // no entrance of its own for the intro: the page transition already brings the whole page in,
  // and a second one here ran after the text was visible, so it blinked out and slid back in
}
