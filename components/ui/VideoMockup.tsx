"use client"

import { useEffect, useRef } from "react"
import { BrowserFrame, PhoneFrame, PHONE_OVER_LAPTOP } from "@/components/ui/DeviceMockup"
import { LAPTOP_SIZE } from "@/components/ui/ProjectMockup"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import type { Project } from "@/types/project"

interface Props {
  project: Project & { video: NonNullable<Project["video"]> }
  priority?: boolean
}

/**
 * Video variant of the project mockup: the browser frame (and, when there is one, a phone frame
 * over it) plays a muted recording of the live site being scrolled instead of swapping
 * screenshots. Used for work whose point is motion. With reduced motion both stay on their poster.
 */
export function VideoMockup({ project, priority = false }: Props) {
  const desktop = useRef<HTMLVideoElement>(null)
  const phone = useRef<HTMLVideoElement>(null)
  const { preference } = useMotionPreference()
  const reduced = preference === "reduced"
  const mobile = project.video.mobile
  const rate = project.video.rate ?? 1

  useEffect(() => {
    const vids = [desktop.current, phone.current].filter((v): v is HTMLVideoElement => !!v)
    if (!vids.length) return
    vids.forEach((v) => {
      v.defaultPlaybackRate = rate
      v.playbackRate = rate
    })
    if (reduced) {
      vids.forEach((v) => {
        v.pause()
        v.currentTime = 0
      })
      return
    }
    // play only while visible; long loops have no business decoding off screen
    const io = new IntersectionObserver(([e]) => {
      vids.forEach((v) => (e.isIntersecting ? void v.play().catch(() => undefined) : v.pause()))
    })
    io.observe(vids[0])
    return () => io.disconnect()
  }, [reduced, rate])

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <div className={LAPTOP_SIZE}>
        <BrowserFrame>
          <video
            ref={desktop}
            src={project.video.src}
            poster={project.video.poster}
            muted
            loop
            playsInline
            preload={priority ? "auto" : "metadata"}
            aria-label={project.video.label}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </BrowserFrame>
        {mobile && (
          <PhoneFrame className={PHONE_OVER_LAPTOP}>
            <video
              ref={phone}
              src={mobile.src}
              poster={mobile.poster}
              muted
              loop
              playsInline
              preload={priority ? "auto" : "metadata"}
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </PhoneFrame>
        )}
      </div>
    </div>
  )
}
