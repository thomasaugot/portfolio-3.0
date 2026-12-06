"use client"
import { ParticleHeading } from "@/components/ui/ParticleHeading"
import { TechTag } from "@/components/ui/TechTag"
import { useTranslations } from "next-intl"
import { Shell } from "@/components/layout/Shell"
import { WireOutline } from "@/components/ui/WireOutline"

interface Bucket {
  label: string
  tags: string[]
}

interface Metric {
  n: string
  u: string
  lbl: string
}

interface Stack {
  buckets: Bucket[]
  metrics: Metric[]
}

// one board of unequal cells, read left to right: the five groups of tools, with the one
// figure set among them (after the first group), never in a box apart
const BUCKET_SPAN = ["col-span-8", "col-span-6", "col-span-6", "col-span-7", "col-span-5"]
const METRIC_SPAN = ["col-span-4"]
const CELL = "relative border-b border-r border-border p-[clamp(1.25rem,2.4vw,2rem)] max-[900px]:col-span-12"

export function HomeStack() {
  const t = useTranslations("home")
  const stack = t.raw("stack") as Stack
  const metrics = stack.metrics

  const bucket = (i: number) => {
    const b = stack.buckets[i]
    return (
      <div key={b.label} data-anim="stack-bucket" className={`${CELL} ${BUCKET_SPAN[i]}`}>
        <p className="mb-5 font-display text-xl font-semibold tracking-tight text-text">{b.label}</p>
        <div className="flex flex-wrap gap-2">
          {b.tags.map((tag) => (
            <TechTag key={`${b.label}-${tag}`} tag={tag} />
          ))}
        </div>
      </div>
    )
  }
  const metric = (i: number) => {
    const m = metrics[i]
    return (
      <div key={m.lbl} data-anim="metric-card" className={`${CELL} card-hover flex flex-col justify-end bg-surface max-[900px]:order-last ${METRIC_SPAN[i]}`}>
        <WireOutline />
        <div className="font-display text-[clamp(44px,6vw,88px)] font-semibold leading-none tracking-[-0.04em] text-text">
          <span data-anim="metric-num" data-value={m.n}>{m.n}</span>
          <span className="text-primary">{m.u}</span>
        </div>
        <p className="mt-3 font-mono text-xs text-text-subtle">{m.lbl}</p>
      </div>
    )
  }

  return (
    <section id="stack" className="section-rule py-[clamp(80px,12vh,160px)]">
      <Shell>
        <div data-anim="section-head" className="mb-14 grid grid-cols-[1fr_2fr] items-end gap-(--gutter) max-[720px]:grid-cols-1 max-[720px]:gap-4">
          <span data-anim="section-meta" className="font-mono text-[12px] text-text-subtle">{t("sections.stack_meta")}</span>
          <ParticleHeading className="font-display font-semibold tracking-tight text-[clamp(2.5rem,5.4vw,5.5rem)] leading-[0.95]">{t("sections.stack_title")}</ParticleHeading>
        </div>

        <div className="grid grid-cols-12 border-l border-t border-border">
          {bucket(0)}
          {metric(0)}
          {bucket(1)}
          {bucket(2)}
          {bucket(3)}
          {bucket(4)}
        </div>
      </Shell>
    </section>
  )
}
