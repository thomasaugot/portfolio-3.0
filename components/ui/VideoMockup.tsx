"use client"

import { useEffect, useRef, useState } from "react"
import { BrowserFrame, PhoneFrame, PHONE_OVER_LAPTOP } from "@/components/ui/DeviceMockup"
import { LAPTOP_SIZE, PHONE_SIZE } from "@/components/ui/ProjectMockup"
import { useMotionPreference } from "@/hooks/useMotionPreference"
import type { Project } from "@/types/project"

interface Props {
  project: Project & { video: NonNullable<Project["video"]> }
  priority?: boolean
  /** False while the project is stacked behind another one (the work page stage): it waits, paused. */
  active?: boolean
  /** False while the project is far down the work page stage: not even its still image is loaded. */
  nearby?: boolean
  /** Width of the device in its scene, when the default (a full-height panel) does not fit. */
  size?: string
}

/** How far outside the window a device starts loading, so it is ready when it scrolls in. */
const LOAD_AHEAD = "600px 0px"

/**
 * Video variant of the project mockup: the browser frame (and, when there is one, a phone frame
 * over it) plays a muted recording of the live site being scrolled instead of swapping
 * screenshots. Used for work whose point is motion. With reduced motion both stay on their poster.
 * A project without a phone recording keeps its phone screenshot in front of the laptop, and a
 * mobile app plays alone on a phone.
 *
 * Nothing heavy loads before it is needed, so a page can hold many of these:
 *  1. far away, or hidden by CSS (the copy for the other screen size): nothing at all
 *  2. close to the window: the still image (poster)
 *  3. close to the window and active: the recording itself
 * With reduced motion it stops at step 2.
 */
export function VideoMockup({ project, priority = false, active = true, nearby = true, size }: Props) {
  const scene = useRef<HTMLDivElement>(null)
  const desktop = useRef<HTMLVideoElement>(null)
  const phone = useRef<HTMLVideoElement>(null)
  const { preference } = useMotionPreference()
  const reduced = preference === "reduced"
  const mobile = project.video.mobile
  const rate = project.video.rate ?? 1
  // once loaded, a still or a recording stays loaded: coming back to it is instant
  const [showPoster, setShowPoster] = useState(priority)
  const [loadVideo, setLoadVideo] = useState(false)

  useEffect(() => {
    const el = scene.current
    if (!el || !nearby) return
    // an element hidden with display:none never intersects, so it never loads
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        setShowPoster(true)
        if (active && !reduced) setLoadVideo(true)
      },
      { rootMargin: LOAD_AHEAD },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [nearby, active, reduced])

  useEffect(() => {
    const vids = [desktop.current, phone.current].filter((v): v is HTMLVideoElement => !!v)
    if (!vids.length || !loadVideo) return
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
    if (!active) {
      vids.forEach((v) => v.pause())
      return
    }
    // play only while visible; long loops have no business decoding off screen
    const io = new IntersectionObserver(([e]) => {
      vids.forEach((v) => (e.isIntersecting ? void v.play().catch(() => undefined) : v.pause()))
    })
    io.observe(vids[0])
    return () => io.disconnect()
  }, [reduced, rate, active, loadVideo])

  if (project.kind === "mobile") {
    const width = size ?? PHONE_SIZE
    const behind = size ? undefined : project.cover2
    return (
      <div ref={scene} className="relative w-full h-full flex items-center justify-center">
        {behind && (
          <PhoneFrame src={behind} alt="" sizes="320px" className={`relative translate-x-[18%] scale-90 opacity-60 z-[1] max-[900px]:hidden ${width}`} />
        )}
        <PhoneFrame className={`relative z-[2] ${behind ? "-translate-x-[18%] max-[900px]:translate-x-0" : ""} ${width}`}>
          <video
            ref={phone}
            src={loadVideo ? project.video.src : undefined}
            poster={showPoster ? project.video.poster : undefined}
            muted
            loop
            playsInline
            preload={!active ? "none" : priority ? "auto" : "metadata"}
            aria-label={project.video.label}
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
        </PhoneFrame>
      </div>
    )
  }

  return (
    <div ref={scene} className="relative w-full h-full flex items-center justify-center">
      <div className={size ?? LAPTOP_SIZE}>
        <BrowserFrame>
          <video
            ref={desktop}
            src={loadVideo ? project.video.src : undefined}
            poster={showPoster ? project.video.poster : undefined}
            muted
            loop
            playsInline
            preload={!active ? "none" : priority ? "auto" : "metadata"}
            aria-label={project.video.label}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </BrowserFrame>
        {!mobile && project.mobileCover && (
          <PhoneFrame src={project.mobileCover} alt="" sizes="160px" className={PHONE_OVER_LAPTOP} />
        )}
        {mobile && (
          <PhoneFrame className={PHONE_OVER_LAPTOP}>
            <video
              ref={phone}
              src={loadVideo ? mobile.src : undefined}
              poster={showPoster ? mobile.poster : undefined}
              muted
              loop
              playsInline
              preload={!active ? "none" : priority ? "auto" : "metadata"}
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </PhoneFrame>
        )}
      </div>
    </div>
  )
}
