"use client"

import Image from "next/image"
import type { ReactNode } from "react"
import { IPhoneMockup } from "@/components/ui/IPhoneMockup"
import { LaptopMockup } from "@/components/ui/LaptopMockup"

// An image that finished loading before hydration never fires onLoad, and .img-fade would keep
// it at opacity 0: reveal it as soon as the element is attached if it is already complete.
const revealIfLoaded = (img: HTMLImageElement | null) => {
  if (img?.complete && img.naturalWidth > 0) img.classList.add("is-loaded")
}

const SHOT = "img-fade object-cover object-top"

// The work pages show a project in the same devices as the home page: the drawn laptop and
// iPhone. These two wrap them with a screenshot (or live content) on the screen.

// ─── PhoneFrame ───────────────────────────────────────────────────────────────

type PhoneFrameProps = {
  src?: string
  alt?: string
  /** Replaces the screenshot with live content (a video). */
  children?: ReactNode
  sizes?: string
  className?: string
  priority?: boolean
}

export function PhoneFrame({ src, alt = "", children, sizes = "200px", className = "", priority = false }: PhoneFrameProps) {
  return (
    <div data-mockup-phone className={className}>
      <IPhoneMockup>
        {children ?? (src && (
          <Image src={src} alt={alt} fill className={SHOT} sizes={sizes} priority={priority} ref={revealIfLoaded} onLoad={(e) => e.currentTarget.classList.add("is-loaded")} />
        ))}
      </IPhoneMockup>
    </div>
  )
}

// ─── BrowserFrame ─────────────────────────────────────────────────────────────

type BrowserFrameProps = {
  src?: string
  alt?: string
  /** Replaces the screenshot with live content (a canvas, a video). */
  children?: ReactNode
  sizes?: string
  priority?: boolean
  phoneOverlay?: {
    src: string
    sizes?: string
    className?: string
  }
}

/** Where the phone stands in front of the laptop: its right corner, a little below the deck. */
export const PHONE_OVER_LAPTOP = "absolute right-[1%] bottom-[-7%] w-[19%] z-[2] max-[900px]:w-[22%]"

export function BrowserFrame({ src, alt = "", children, sizes = "50vw", priority = false, phoneOverlay }: BrowserFrameProps) {
  return (
    <div className="relative w-full">
      <LaptopMockup>
        {children ?? (src && (
          <Image key={src} src={src} alt={alt} fill className={SHOT} sizes={sizes} priority={priority} ref={revealIfLoaded} onLoad={(e) => e.currentTarget.classList.add("is-loaded")} />
        ))}
      </LaptopMockup>
      {phoneOverlay && (
        <PhoneFrame src={phoneOverlay.src} alt="" sizes={phoneOverlay.sizes ?? "160px"} className={phoneOverlay.className ?? PHONE_OVER_LAPTOP} />
      )}
    </div>
  )
}
