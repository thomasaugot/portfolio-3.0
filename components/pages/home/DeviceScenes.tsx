"use client"
import { IconSync, IconZoho } from "@/components/ui/Icons"
import { CONTACT_QR } from "@/constants/contact-qr"

/**
 * What a phone stands on in the home chapters: a plate in the site's own language (surface,
 * hairline, blueprint grid) carrying the one object the product starts from. The device and
 * its recording stay untouched; the plate is where the page speaks.
 */

/** Activations start with a code on a table: a real one, which opens the contact section. */
export function QrPlate({ locale, hint }: { locale: string; hint: string }) {
  const qr = CONTACT_QR[locale] ?? CONTACT_QR.en
  return (
    <div className="plate-grid absolute inset-y-[6%] left-0 w-[78%] border border-border bg-surface">
      <div className="absolute left-[9%] top-[11%] w-[52%]">
        <div className="relative p-[9%]">
          {/* viewfinder corners */}
          <span aria-hidden="true" className="absolute left-0 top-0 h-4 w-4 border-l-2 border-t-2 border-primary" />
          <span aria-hidden="true" className="absolute right-0 top-0 h-4 w-4 border-r-2 border-t-2 border-primary" />
          <span aria-hidden="true" className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-primary" />
          <span aria-hidden="true" className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-primary" />
          <svg viewBox={qr.viewBox} role="img" aria-label={hint} shapeRendering="crispEdges" className="block h-auto w-full fill-text">
            <path d={qr.d} />
          </svg>
        </div>
        <p className="mt-4 font-mono text-xs leading-normal text-text-subtle">{hint}</p>
      </div>
    </div>
  )
}

const DOT_DELAY = ["", "[animation-delay:-0.7s]", "[animation-delay:-1.4s]"]

/**
 * The CRM the app syncs with, and the link between the two: the Zoho mark in white on one
 * side, the phone on the other, and data travelling both ways between them around a sync sign.
 */
export function ZohoSync() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <IconZoho className="absolute left-0 top-1/2 h-auto w-[36%] -translate-y-1/2 text-text max-[900px]:w-[30%]" />
      <div className="absolute left-[38%] top-1/2 flex w-[15%] -translate-y-1/2 flex-col items-center gap-3 max-[900px]:left-[32%] max-[900px]:w-[14%]">
        <div className="relative h-1.5 w-full overflow-hidden">
          {DOT_DELAY.map((delay) => (
            <span key={delay} className={`sync-dot absolute top-0 h-1.5 w-1.5 bg-primary ${delay}`} />
          ))}
        </div>
        <IconSync className="sync-turn h-auto w-[34%] text-primary" />
        <div className="relative h-1.5 w-full overflow-hidden">
          {DOT_DELAY.map((delay) => (
            <span key={delay} className={`sync-dot sync-dot-back absolute top-0 h-1.5 w-1.5 bg-text ${delay}`} />
          ))}
        </div>
      </div>
    </div>
  )
}
