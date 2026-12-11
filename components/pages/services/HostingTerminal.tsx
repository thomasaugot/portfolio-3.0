"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { HOSTING_SESSION, TERMINAL_HEADER } from "@/constants/services"
import { prefersReducedMotion } from "@/utils/animations/motionPrefs"

const TYPE_MS = 38
const AFTER_COMMAND_MS = 420
const AFTER_OUTPUT_MS = 1100
const RESTART_MS = 3500

/**
 * Servers and domains: a terminal on a VPS typing the work of looking after a site
 * (containers, an update, the certificate, the domain, the backups). It types only while on screen,
 * and starts again from the top once the session is over.
 */
export function HostingTerminal() {
  const box = useRef<HTMLDivElement>(null)
  // how far the session has gone: the step, the letters typed of its command, and whether its output shows
  const [step, setStep] = useState(0)
  const [typed, setTyped] = useState(0)
  const [answered, setAnswered] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const lines = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = box.current
    if (!el) return
    if (prefersReducedMotion()) { setStep(HOSTING_SESSION.length - 1); setTyped(999); setAnswered(true); return }
    const watch = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.2 })
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  useEffect(() => {
    if (!onScreen) return
    const command = HOSTING_SESSION[step].command
    let timer: number
    if (typed < command.length) timer = window.setTimeout(() => setTyped(typed + 1), TYPE_MS)
    else if (!answered) timer = window.setTimeout(() => setAnswered(true), AFTER_COMMAND_MS)
    else if (step < HOSTING_SESSION.length - 1) timer = window.setTimeout(() => { setStep(step + 1); setTyped(0); setAnswered(false) }, AFTER_OUTPUT_MS)
    else timer = window.setTimeout(() => { setStep(0); setTyped(0); setAnswered(false) }, RESTART_MS)
    return () => window.clearTimeout(timer)
  }, [onScreen, step, typed, answered])

  // like a real terminal: once the window is full, the newest line stays at the bottom
  useEffect(() => {
    const el = lines.current
    if (el) el.scrollTop = el.scrollHeight
  }, [step, typed, answered])

  return (
    // the Mac's desktop (the Mojave night wallpaper) with the Terminal window open on it, about a quarter of the screen
    <div ref={box} aria-hidden="true" className="relative h-full overflow-hidden">
      <Image src="/assets/videos/services/hosting-mojave.webp" alt="" fill sizes="(max-width: 900px) 100vw, 55vw" className="object-cover object-center" />
      <div className="absolute left-[9%] top-[13%] flex h-[56%] w-[54%] flex-col overflow-hidden rounded-[0.9cqw] bg-term font-mono text-[clamp(6px,1.3cqw,12px)] leading-[1.45] text-term-text shadow-[0_2cqw_5cqw_-1cqw_rgba(0,0,0,0.55)] ring-1 ring-black/40">
      {/* the window bar of macOS Terminal: its three buttons and the session's title */}
      <div className="relative flex shrink-0 items-center gap-[0.6cqw] px-[1.1cqw] py-[0.9cqw]">
        <span className="h-[1cqw] w-[1cqw] rounded-full bg-mac-close" />
        <span className="h-[1cqw] w-[1cqw] rounded-full bg-mac-min" />
        <span className="h-[1cqw] w-[1cqw] rounded-full bg-mac-max" />
        <span className="absolute inset-x-0 text-center font-sans text-[0.95em] font-semibold text-term-cursor">deploy - ssh - 80×24</span>
      </div>
      <div ref={lines} className="min-h-0 flex-1 overflow-hidden px-[1.3cqw] pb-[1.3cqw]">
        <p className="m-0">{TERMINAL_HEADER}</p>
        {HOSTING_SESSION.slice(0, step + 1).map((line, i) => {
          const current = i === step
          return (
            <div key={line.command}>
              <p className="m-0 whitespace-pre-wrap break-all">
                {line.prompt} {current ? line.command.slice(0, typed) : line.command}
                {current && !answered && <span className="ml-[0.3em] inline-block h-[1.15em] w-[0.6em] translate-y-[0.2em] bg-term-cursor" />}
              </p>
              {(!current || answered) && line.output.map((out) => <p key={out.text} className="m-0 whitespace-pre">{out.text}</p>)}
            </div>
          )
        })}
      </div>
      </div>
    </div>
  )
}
