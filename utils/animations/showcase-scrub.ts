import { gsap, ScrollTrigger } from "@/lib/gsap"
import { FrameSequence } from "@/lib/frame-sequence"
import {
  SHOWCASE_FRAMES,
  SHOWCASE_FRAME_COUNT,
  SHOWCASE_FRAME_WIDTH,
  SHOWCASE_PIN_LENGTH,
} from "@/constants/showcase"

const pad = (n: number) => String(n).padStart(3, "0")

/** Navbar height (72px) plus breathing room. */
const NAV_CLEARANCE = 88

/**
 * Home showcase (Cinder): the section is pinned and the
 * reader's scroll drives a recording of the project being used.
 *
 * GSAP pins instead of CSS sticky because the root layout sets
 * overflow-x-hidden on both <html> and <body>, which turns <body> into the
 * scroll container and makes position: sticky inert. The pins are regular
 * fixed pins: PageShell keeps will-change off <main> outside transitions,
 * so nothing above them creates a containing block.
 *
 * Wide screens pin the whole row (copy beside the browser). Narrow screens,
 * where the row stacks taller than the viewport, pin only the browser.
 */
interface Chapter {
  /** data-chapter value on the section */
  id: string
  frames: string[]
  count: number
  width: number
  /** scroll distance of the pin, in % of the viewport height. Omit to play without pinning. */
  pinLength?: number
}

function scrubChapter({ id, frames, count, width, pinLength }: Chapter): (() => void) | void {
  const root = document.querySelector<HTMLElement>(`[data-chapter='${id}']`)
  const row = root?.querySelector<HTMLElement>("[data-showcase='row']")
  const stage = root?.querySelector<HTMLElement>("[data-showcase='stage']")
  const canvas = root?.querySelector<HTMLCanvasElement>("[data-showcase='canvas']")
  const readout = root?.querySelector<HTMLElement>("[data-showcase='frame']")
  if (!row || !stage || !canvas) return

  const seq = new FrameSequence(canvas, frames, width)
  // Phones: the canvas is a tall crop of the 16:10 recording. Start on the burger, then pan to the
  // ingredient labels (left) and finally the receipt (right) so the baked-in text stays readable.
  seq.focusX = (p) => {
    const ease = (t: number) => t * t * (3 - 2 * t)
    const seg = (a: number, b: number) => Math.min(1, Math.max(0, (p - a) / (b - a)))
    return 0.5 + (0.27 - 0.5) * ease(seg(0.45, 0.7)) + (0.78 - 0.27) * ease(seg(0.75, 0.95))
  }
  seq.onFrame = (i) => {
    if (readout) readout.textContent = `${pad(i + 1)} / ${pad(count)}`
  }

  // frames start downloading two screens before the section arrives
  const preload = ScrollTrigger.create({
    trigger: row,
    start: "top 300%",
    once: true,
    onEnter: () => seq.load(),
  })

  // Unpinned: the sequence plays while the device crosses the screen, and the page never stops scrolling.
  if (!pinLength) {
    const play = ScrollTrigger.create({
      trigger: stage,
      start: "top 85%",
      end: "bottom 15%",
      scrub: true,
      onUpdate: (self) => seq.seek(self.progress),
    })
    return () => {
      preload.kill()
      play.kill()
      seq.dispose()
    }
  }

  const mm = gsap.matchMedia()
  mm.add("(min-width: 901px)", () => {
    ScrollTrigger.create({
      trigger: row,
      pin: true,
      anticipatePin: 1,
      // Centre the row in the space under the fixed navbar. When the row is
      // taller than that space (long French copy on a short laptop screen),
      // centring pushed its top under the navbar, so pin it just below instead.
      start: () => {
        const room = window.innerHeight - NAV_CLEARANCE
        return row.offsetHeight > room
          ? `top top+=${NAV_CLEARANCE}`
          : `center ${NAV_CLEARANCE + room / 2}px`
      },
      invalidateOnRefresh: true,
      end: `+=${pinLength}%`,
      scrub: true,
      onUpdate: (self) => seq.seek(self.progress),
    })
  })
  mm.add("(max-width: 900px)", () => {
    ScrollTrigger.create({
      trigger: stage,
      pin: true,
      anticipatePin: 1,
      // centred in the space under the navbar, like the desktop row
      start: () => `center ${NAV_CLEARANCE + (window.innerHeight - NAV_CLEARANCE) / 2}px`,
      invalidateOnRefresh: true,
      end: `+=${pinLength}%`,
      scrub: true,
      onUpdate: (self) => seq.seek(self.progress),
    })
  })

  return () => {
    preload.kill()
    mm.revert()
    seq.dispose()
  }
}

export const initShowcaseScrub = () =>
  scrubChapter({ id: "cinder", frames: SHOWCASE_FRAMES, count: SHOWCASE_FRAME_COUNT, width: SHOWCASE_FRAME_WIDTH, pinLength: SHOWCASE_PIN_LENGTH })

