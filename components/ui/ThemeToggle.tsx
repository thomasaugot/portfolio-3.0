"use client"

import { useTranslations } from "next-intl"
import { useEffect, useState } from "react"
import { IconSun, IconMoon } from "@/components/ui/Icons"

interface ThemeToggleProps {
  /** "icon" = compact square for the header; "row" = icon plus visible label (mobile menu). */
  variant?: "icon" | "row"
  className?: string
}

export function ThemeToggle({ variant = "icon", className = "" }: ThemeToggleProps) {
  const t = useTranslations("theme")
  const [theme, setTheme] = useState<"light" | "dark" | null>(null)

  useEffect(() => {
    const stored = (() => { try { return localStorage.getItem("theme") } catch { return null } })()
    const current = (document.documentElement.getAttribute("data-theme") as "light" | "dark" | null)
      ?? (stored === "light" ? "light" : "dark")
    // Make sure the attribute is actually present (covers any case where the
    // pre-paint script didn't apply it).
    document.documentElement.setAttribute("data-theme", current)
    setTheme(current)
  }, [])

  if (!theme) return null

  const next  = theme === "dark" ? "light" : "dark"
  const label = theme === "dark" ? t("to_light") : t("to_dark")
  const Icon  = theme === "dark" ? IconSun : IconMoon

  const onClick = () => {
    // Persist the choice, then fully reload — the pre-paint script in the layout
    // re-applies the saved theme on load, so the whole app re-renders cleanly in
    // the new theme (every component re-reads data-theme).
    try { localStorage.setItem("theme", next) } catch {}
    document.documentElement.setAttribute("data-theme", next)
    window.location.reload()
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={[
        "inline-flex items-center justify-center cursor-pointer shrink-0 keyboard-focus-ring",
        "border border-border-2 text-text-muted bg-transparent",
        "transition-[color,border-color,background] duration-(--duration-normal) ease-out",
        "hover:border-primary hover:text-primary",
        variant === "icon"
          ? "w-8 h-8"
          : "gap-2.5 min-h-11 px-3.5 font-mono text-[13px] tracking-[0.04em] text-text",
        className,
      ].join(" ")}
    >
      <Icon size={16} />
      {variant === "row" && <span>{label}</span>}
    </button>
  )
}
