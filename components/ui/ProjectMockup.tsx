"use client"

import { BrowserFrame, PhoneFrame, PHONE_OVER_LAPTOP } from "@/components/ui/DeviceMockup"

const SCENE = "relative w-full h-full flex items-center justify-center"

/** The laptop fills its panel, held back only on short windows so it never leaves it. */
export const LAPTOP_SIZE = "relative shrink-0 z-[1] w-[min(94%,calc((100svh-250px)*1.45))] max-[900px]:w-[92%]"
/** A phone alone: as tall as the panel allows. */
export const PHONE_SIZE = "w-[min(44%,calc((100svh-290px)*0.47))] max-[900px]:w-[min(46%,220px)]"

// ─── WebMockup ────────────────────────────────────────────────────────────────

export type WebMockupProps = {
  desktop: string
  mobile?: string
  alt?: string
  sizes?: string
  mobileSizes?: string
  priority?: boolean
  /** width of the laptop in its scene, when the default (a full-height panel) does not fit */
  size?: string
}

export function WebMockup({ desktop, mobile, alt = "", sizes = "(max-width: 900px) 92vw, 46vw", mobileSizes = "160px", priority = false, size = LAPTOP_SIZE }: WebMockupProps) {
  return (
    <div className={SCENE}>
      <div className={size}>
        <BrowserFrame
          src={desktop}
          alt={alt}
          sizes={sizes}
          priority={priority}
          phoneOverlay={mobile ? { src: mobile, sizes: mobileSizes, className: PHONE_OVER_LAPTOP } : undefined}
        />
      </div>
    </div>
  )
}

// ─── MobileMockup ─────────────────────────────────────────────────────────────

export type MobileMockupProps = {
  mobile: string
  mobile2?: string
  alt?: string
  sizes?: string
  priority?: boolean
  /** width of the phone in its scene, when the default (a full-height panel) does not fit */
  size?: string
}

export function MobileMockup({ mobile, mobile2, alt = "", sizes = "(max-width: 900px) 46vw, 320px", priority = false, size = PHONE_SIZE }: MobileMockupProps) {
  return (
    <div className={SCENE}>
      {mobile2 && (
        <PhoneFrame src={mobile2} alt="" sizes={sizes} className={`relative translate-x-[18%] scale-90 opacity-60 z-[1] max-[900px]:hidden ${size}`} />
      )}
      <PhoneFrame src={mobile} alt={alt} sizes={sizes} priority={priority} className={`relative z-[2] ${mobile2 ? "-translate-x-[18%] max-[900px]:translate-x-0" : ""} ${size}`} />
    </div>
  )
}
