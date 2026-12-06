import type { ReactNode } from "react"

/**
 * A laptop drawn in CSS, seen from the front: a dark graphite lid with an even, thin bezel
 * and a camera, and a slim deck of the same dark metal under it, a touch wider than the lid.
 * Dark on purpose: on this near-black page a silver base was the brightest thing on screen.
 * Every size is a share of the laptop's own width (cqw), so it holds its proportions at any
 * size. The screen is 16:10, like the recordings shown in it.
 */
export function LaptopMockup({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`@container relative ${className}`}>
      {/* lid: a hairline of lit metal around a black bezel */}
      <div className="relative mx-auto w-[91%] rounded-t-[1.9cqw] rounded-b-[0.3cqw] bg-[linear-gradient(180deg,#4a4a4e_0%,#2a2a2d_30%,#19191b_100%)] p-[0.22cqw]">
        <div className="relative rounded-t-[1.7cqw] rounded-b-[0.2cqw] bg-black p-[1.15cqw] pb-[1.3cqw]">
          {/* camera */}
          <span aria-hidden="true" className="absolute left-1/2 top-[0.36cqw] h-[0.42cqw] w-[0.42cqw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_35%,#2f3a48,#07090b_70%)]" />
          {/* screen */}
          <div className="relative aspect-[16/10] overflow-hidden rounded-[0.5cqw] bg-black">
            {children}
            {/* glass: a faint diagonal sheen */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0)_32%)]" />
          </div>
        </div>
      </div>

      {/* deck: its front edge, lit along the top, with the notch to open the lid */}
      <div className="relative h-[1.25cqw] rounded-t-[0.2cqw] rounded-b-[1.1cqw] bg-[linear-gradient(180deg,#5a5a5f_0%,#343437_18%,#1d1d1f_70%,#101011_100%)] shadow-[0_2.2cqw_3.4cqw_-1.4cqw_rgba(0,0,0,0.9)]">
        <span aria-hidden="true" className="absolute left-1/2 top-0 h-[0.42cqw] w-[13%] -translate-x-1/2 rounded-b-[0.5cqw] bg-[linear-gradient(180deg,#141415,#2b2b2e)]" />
      </div>
    </div>
  )
}
