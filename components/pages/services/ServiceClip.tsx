"use client"

import { useEffect, useRef, type ReactNode } from "react"
import Image from "next/image"
import { HostingTerminal } from "@/components/pages/services/HostingTerminal"
import { IPhoneMockup } from "@/components/ui/IPhoneMockup"
import { LaptopMockup } from "@/components/ui/LaptopMockup"
import { SERVICE_CLIPS } from "@/constants/services"

/**
 * One service's recording in the site's own laptop or iPhone, as large as its sheet allows.
 * Servers and domains has no recording: its laptop shows the terminal. Videos only play on screen.
 */
export function ServiceClip({ id }: { id: string }) {
  const clip = SERVICE_CLIPS[id]
  const player = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const el = player.current
    if (!el) return
    const watch = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) el.play().catch(() => {}); else el.pause() }, { threshold: 0.2 })
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  let screen: ReactNode = <HostingTerminal />
  if (clip?.video) screen = <video ref={player} src={clip.video} poster={clip.poster} muted loop playsInline preload="none" aria-hidden="true" className="block h-full w-full object-cover object-top" />
  else if (clip) screen = <Image src={clip.poster} alt="" fill sizes="(max-width: 900px) 100vw, 55vw" className="object-cover object-left-top" />

  // the area is a size container: the device takes the full width unless the height runs out first
  return (
    <div className="@container/area flex h-full items-center justify-center [container-type:size]">
      {clip?.tall
        ? <IPhoneMockup className="w-[min(100cqw,42cqh)]">{screen}</IPhoneMockup>
        : <LaptopMockup className="w-[min(100cqw,165cqh)]">{screen}</LaptopMockup>}
    </div>
  )
}
