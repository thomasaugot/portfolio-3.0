"use client"

import { useEffect, useRef, useState } from "react"
import { useTranslations } from "next-intl"
import { useAppReadyContext } from "@/contexts/AppReadyContext"

interface TerminalCopy {
  aria: string
  ls: string
  items: string[]
  cat: string
  pairs: { k: string; v: string }[]
  status_cmd: string
  status: string
}

type Line = { type: "prompt" | "ok" | "key" | "out" | "blank"; text: string } | { type: "pair"; key: string; value: string }

const BLANK: Line = { type: "blank", text: "" }

const IDLE_CMDS = ["git status", "npm run build", "docker compose ps", "git log --oneline -3", "npx tsc --noEmit"]

export function HomeTerminal() {
  const { loaderGone } = useAppReadyContext()
  const copy = useTranslations("home.hero").raw("terminal") as TerminalCopy
  const LINES: Line[] = [
    { type: "prompt", text: copy.ls },
    ...copy.items.map((text): Line => ({ type: "ok", text })),
    BLANK,
    { type: "prompt", text: copy.cat },
    { type: "key", text: "{" },
    ...copy.pairs.map((pair): Line => ({ type: "pair", key: `  "${pair.k}"`, value: ` ${pair.v}` })),
    { type: "key", text: "}" },
    BLANK,
    { type: "prompt", text: copy.status_cmd },
    { type: "out", text: copy.status },
    BLANK,
  ]
  const total = LINES.length
  const [visibleCount, setVisibleCount] = useState(0)
  const [idle, setIdle] = useState("")
  const bodyRef = useRef<HTMLDivElement>(null)

  // Once the intro has played, the prompt occasionally types a command, pauses, and clears.
  useEffect(() => {
    if (visibleCount < total) return
    let timer = 0, cancelled = false, n = 0
    const run = () => {
      const cmd = IDLE_CMDS[n++ % IDLE_CMDS.length]
      let i = 0
      const type = () => {
        if (cancelled) return
        i++
        setIdle(cmd.slice(0, i))
        if (i < cmd.length) timer = window.setTimeout(type, 55 + Math.random() * 60)
        else timer = window.setTimeout(() => { setIdle(""); timer = window.setTimeout(run, 12000 + Math.random() * 6000) }, 2600)
      }
      type()
    }
    timer = window.setTimeout(run, 6000)
    return () => { cancelled = true; window.clearTimeout(timer) }
  }, [visibleCount, total])

  useEffect(() => {
    if (!loaderGone) return
    let i = 0
    const interval = setInterval(() => {
      i++
      setVisibleCount(i)
      if (i >= total) clearInterval(interval)
      if (bodyRef.current) {
        bodyRef.current.scrollTop = bodyRef.current.scrollHeight
      }
    }, 80)
    return () => clearInterval(interval)
  }, [loaderGone, total])

  return (
    <div
      className={[
        "terminal flex-1 flex flex-col font-mono text-[16px] relative overflow-hidden",
        "bg-surface border border-border shadow-(--shadow-terminal)",
        "before:content-[''] before:absolute before:inset-0 before:pointer-events-none",
        "before:bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.012)_0_1px,transparent_1px_3px)]",
      ].join(" ")}
      aria-label={copy.aria}
      role="img"
    >
      {/* Title bar */}
      <div className="flex items-center gap-2 py-2.5 px-3.5 border-b border-border bg-surface-2 shrink-0" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
        <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
        <span className="flex-1 text-center text-caption text-text-subtle tracking-wider">thomas@fuerteventura — ~/work</span>
        <div className="flex">
          <span className="text-caption text-text-subtle px-2 py-1 border border-transparent">bash</span>
          <span className="text-caption text-text px-2 py-1 border border-border-2 bg-bg">node</span>
        </div>
      </div>

      {/* Body */}
      <div ref={bodyRef} className="flex-1 px-4.5 py-4.5 overflow-hidden relative">
        {LINES.map((line, idx) => {
          const shown = idx < visibleCount
          const isAnimating = visibleCount < LINES.length
          const isCurrentLast = idx === visibleCount - 1
          const h = shown ? "" : " invisible"

          if (line.type === "blank") return <div key={idx} className={`whitespace-pre min-h-[1.5em]${h}`} />
          if (line.type === "prompt") return (
            <div key={idx} className={`whitespace-pre min-h-[1.5em]${h}`}>
              <span className="text-primary">❯ </span>
              <span className="text-text">{line.text}</span>
              {isCurrentLast && isAnimating && (
                <span className="inline-block w-2 h-[1em] bg-primary align-[-2px] animate-[blink_1s_steps(2)_infinite] ml-0.5" />
              )}
            </div>
          )
          if (line.type === "pair") return (
            <div key={idx} className={`whitespace-pre min-h-[1.5em]${h}`}>
              <span className="text-primary">{line.key}</span>
              <span className="text-text-muted">:</span>
              <span className="text-(--color-str)">{line.value}</span>
            </div>
          )
          if (line.type === "ok") return <div key={idx} className={`whitespace-pre min-h-[1.5em] text-ok${h}`}>{line.text}</div>
          if (line.type === "key") return <div key={idx} className={`whitespace-pre min-h-[1.5em] text-primary${h}`}>{line.text}</div>
          return <div key={idx} className={`whitespace-pre min-h-[1.5em] text-text-muted${h}`}>{line.text}</div>
        })}
        <div className={`whitespace-pre min-h-[1.5em]${visibleCount >= LINES.length ? "" : " invisible"}`}>
          <span className="text-primary">❯ </span>
          <span className="text-text">{idle}</span>
          <span className="inline-block w-2 h-[1em] bg-primary align-[-2px] animate-[blink_1s_steps(2)_infinite] ml-0.5" />
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-border py-2 px-3.5 flex justify-between items-center text-caption text-text-subtle bg-surface-2 shrink-0">
        <div className="flex gap-3.5">
          <span><span className="text-primary">main</span></span>
          <span>node v22.3.0</span>
          <span>npm 10.x</span>
        </div>
        <span>UTF-8</span>
      </div>
    </div>
  )
}
