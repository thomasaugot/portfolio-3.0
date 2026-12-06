"use client"

import { useEffect, useState } from "react"
import { useLocale } from "next-intl"

const LABEL: Record<string, string> = {
  en: "Back to top",
  fr: "Retour en haut",
  es: "Volver arriba",
}

export function BackToTop() {
  const locale = useLocale()
  const [pastFirstScreen, setPastFirstScreen] = useState(false)
  const [footerInView, setFooterInView] = useState(false)

  // Only after the first screen has been scrolled past.
  useEffect(() => {
    const onScroll = () => setPastFirstScreen(window.scrollY > window.innerHeight)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Never sit on top of the footer text: hide while the footer is in view.
  useEffect(() => {
    const footer = document.querySelector("footer")
    if (!footer) return
    const io = new IntersectionObserver(([e]) => setFooterInView(e.isIntersecting), { threshold: 0 })
    io.observe(footer)
    return () => io.disconnect()
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  if (!pastFirstScreen || footerInView) return null

  return (
    <button
      onClick={scrollToTop}
      aria-label={LABEL[locale] ?? LABEL.en}
      className="fixed bottom-4 left-4 z-30 w-11 h-11 border border-primary bg-primary text-black font-mono text-[20px] font-semibold flex items-center justify-center cursor-pointer shadow-md transition-[transform,background,border-color] duration-300 hover:bg-text hover:border-text hover:scale-105 keyboard-focus-ring in-data-menu-open:hidden"
    >
      <span aria-hidden="true">↑</span>
    </button>
  )
}
