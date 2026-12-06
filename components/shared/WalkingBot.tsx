"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { LuBot } from "react-icons/lu"
import { usePathname } from "next/navigation"
import { useLocale } from "next-intl"
import { ChatConversationPanel } from "@/components/shared/ChatConversationPanel"
import { useChatConversation } from "@/hooks/useChatConversation"
import { useMotionPreferenceContext } from "@/contexts/MotionPreferenceContext"
import { STORAGE_KEY } from "@/components/shared/CookieBanner"

const BUBBLE: Record<string, string> = {
  en: "Let's talk",
  fr: "On discute ?",
  es: "¿Hablamos?",
}

// Idle bob — gentle vertical "breathing" so the bot feels alive without ever
// drifting off-screen or dodging the cursor (which made it hard to click).
const BOB_AMPLITUDE = 4    // px
const BOB_SPEED     = 0.04 // radians per frame

export function WalkingBot() {
  const locale = useLocale()
  const lang = ["en", "fr", "es"].includes(locale) ? locale : "en"
  const { preference } = useMotionPreferenceContext()

  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const [sectionInView, setSectionInView] = useState(false)
  // Don't appear until the cookie banner has been answered (it shares the corner
  // and must be dealt with first). Starts true on the server so SSR matches; the
  // mount effect corrects it.
  const [bannerAnswered, setBannerAnswered] = useState(true)
  // Fine pointer = desktop/no-touch. Tracked via matchMedia so it updates on
  // hybrid devices. Walk + cursor-repel run only when this is true and motion is allowed.
  const [finePointer, setFinePointer] = useState(false)
  const animate = finePointer && preference !== "reduced"

  const avatarRef = useRef<HTMLSpanElement>(null)
  const rootRef   = useRef<HTMLDivElement>(null)
  const chat = useChatConversation(lang)

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)")
    const sync = (matches: boolean) => setFinePointer(matches)
    sync(mq.matches)
    const onChange = (e: MediaQueryListEvent) => sync(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  // Reveal once the cookie banner has been answered (fires `cookie_consent`).
  useEffect(() => {
    setBannerAnswered(!!localStorage.getItem(STORAGE_KEY))
    const onConsent = () => setBannerAnswered(true)
    window.addEventListener("cookie_consent", onConsent)
    return () => window.removeEventListener("cookie_consent", onConsent)
  }, [])

  // ── Idle bob loop (desktop only, paused when tab hidden) ──
  useEffect(() => {
    if (!animate || open) return
    const el = avatarRef.current
    if (!el) return

    let raf = 0
    let t = 0

    const tick = () => {
      t += BOB_SPEED
      const bob = Math.sin(t) * BOB_AMPLITUDE
      el.style.transform = `translateY(${bob.toFixed(2)}px)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)

    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf)
      else raf = requestAnimationFrame(tick)
    }
    document.addEventListener("visibilitychange", onVisibility)

    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener("visibilitychange", onVisibility)
      if (el) el.style.transform = ""
    }
  }, [animate, open, sectionInView, bannerAnswered])

  // ── Close popover on Escape / outside click ──
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("mousedown", onDown)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("mousedown", onDown)
    }
  }, [open])

  const toggle = useCallback(() => setOpen(o => !o), [])

  // The launcher hides while #contact (which embeds the same chat) or the footer is in view,
  // and the floating chat closes when #contact scrolls in so two chats are never open at once.
  useEffect(() => {
    const targets = [document.getElementById("contact"), document.querySelector("footer")].filter(Boolean) as Element[]
    if (!targets.length) { setSectionInView(false); return }
    const inView = new Set<Element>()
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) inView.add(e.target); else inView.delete(e.target) })
      setSectionInView(inView.size > 0)
      if (targets[0] && inView.has(targets[0])) setOpen(false)
    }, { threshold: 0 })
    targets.forEach(t => io.observe(t))
    return () => io.disconnect()
  }, [pathname])

  if (!bannerAnswered) return null

  return (
    <div
      ref={rootRef}
      // Hide entirely while the mobile menu is open (it owns the screen then).
      className="fixed bottom-4 right-4 flex flex-col items-end gap-2.5 pointer-events-none in-data-menu-open:hidden"
      style={{ zIndex: open ? "calc(var(--z-toast) + 1)" : "var(--z-bot)" }}
    >
      {/* Expanding chat popover */}
      {open && (
        <div className="pointer-events-auto w-[min(440px,calc(100vw-2rem))] animate-[fade-in-up_0.3s_var(--ease-out)_both] origin-bottom-right">
          <ChatConversationPanel
            {...chat}
            locale={lang}
            instance="floating"
            onClose={() => setOpen(false)}
            className="h-[min(680px,calc(100dvh-2rem))]"
          />
        </div>
      )}

      {/* One launcher: bot icon plus label (icon only on small phones). */}
      {!open && !sectionInView && (
        <button
          type="button"
          onClick={toggle}
          aria-label={BUBBLE[lang]}
          className="keyboard-focus-ring group pointer-events-auto h-12 min-w-12 inline-flex items-center justify-center gap-2.5 px-3.5 max-[420px]:px-0 max-[420px]:w-12 bg-primary text-black border border-primary font-mono text-[15px] font-medium tracking-[0.02em] cursor-pointer shadow-md hover:bg-text hover:text-bg hover:border-text transition-[background,border-color,color] duration-200"
        >
          {/* Bob target (JS sets translateY) wraps the scale target (hover bounce). */}
          <span ref={avatarRef} className="grid place-items-center will-change-transform">
            <span className="grid place-items-center transition-transform duration-200 group-hover:scale-110">
              <LuBot size={22} aria-hidden="true" />
            </span>
          </span>
          <span className="max-[420px]:hidden">{BUBBLE[lang]}</span>
        </button>
      )}
    </div>
  )
}
