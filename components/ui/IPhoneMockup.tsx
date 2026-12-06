import type { ReactNode } from "react"

/**
 * A modern iPhone drawn in CSS: titanium band, black bezel, dynamic island and
 * side buttons. Every size is a share of the phone's own width (cqw), so it
 * holds its proportions at any size. The screen is 393 × 852, like the device.
 */
export function IPhoneMockup({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`@container relative ${className}`}>
      {/* side buttons sit just outside the band: action, volume up, volume down, then power */}
      <span aria-hidden="true" className="absolute left-[-0.9cqw] top-[18%] h-[4.2%] w-[1.4cqw] rounded-l-[0.8cqw] bg-[linear-gradient(90deg,#5b5b60,#2a2a2d)]" />
      <span aria-hidden="true" className="absolute left-[-0.9cqw] top-[25.5%] h-[7.5%] w-[1.4cqw] rounded-l-[0.8cqw] bg-[linear-gradient(90deg,#5b5b60,#2a2a2d)]" />
      <span aria-hidden="true" className="absolute left-[-0.9cqw] top-[34.5%] h-[7.5%] w-[1.4cqw] rounded-l-[0.8cqw] bg-[linear-gradient(90deg,#5b5b60,#2a2a2d)]" />
      <span aria-hidden="true" className="absolute right-[-0.9cqw] top-[28%] h-[11%] w-[1.4cqw] rounded-r-[0.8cqw] bg-[linear-gradient(270deg,#5b5b60,#2a2a2d)]" />

      {/* titanium band */}
      <div className="relative rounded-[15.5cqw] bg-[linear-gradient(145deg,#6e6e73_0%,#2c2c2e_28%,#1a1a1c_55%,#48484c_100%)] p-[1.1cqw] shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9),0_18px_36px_-12px_rgba(0,0,0,0.7),inset_0_0_0_0.3cqw_rgba(255,255,255,0.08)]">
        {/* black bezel */}
        <div className="rounded-[14.4cqw] bg-black p-[3.4cqw]">
          {/* screen */}
          <div className="relative aspect-[393/852] overflow-hidden rounded-[11.2cqw] bg-black">
            {children}
            {/* dynamic island */}
            <span aria-hidden="true" className="absolute left-1/2 top-[1.3%] h-[3.9%] w-[33%] -translate-x-1/2 rounded-full bg-black" />
            {/* glass: a faint diagonal sheen */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.07)_0%,rgba(255,255,255,0)_38%)]" />
          </div>
        </div>
      </div>
    </div>
  )
}
