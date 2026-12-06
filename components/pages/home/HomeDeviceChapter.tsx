"use client"
import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { useLocale, useTranslations } from "next-intl"
import { Shell } from "@/components/layout/Shell"
import { Button } from "@/components/ui/Button"
import { QrPlate, ZohoSync } from "@/components/pages/home/DeviceScenes"
import { IconArrowOut } from "@/components/ui/Icons"
import { IPhoneMockup } from "@/components/ui/IPhoneMockup"
import { LaptopMockup } from "@/components/ui/LaptopMockup"
import { ParticleHeading } from "@/components/ui/ParticleHeading"
import { TechTag } from "@/components/ui/TechTag"

interface Props {
  /** section id, and the key of its copy in home.json ("sections.<id>_meta", "<id>.sub"…) */
  id: string
  /** a recording of the product… */
  video?: string
  poster?: string
  /** …or stills of it, shown one after the other */
  screens?: string[]
  /** a phone standing in front of the laptop: the product's second screen, as stills or a recording */
  phoneScreens?: string[]
  phoneVideo?: string
  phonePoster?: string
  /** second of the recording at which the stills on the other device move from the first to the second: cause, then effect */
  syncAt?: number
  /** phone only: the plate the phone stands on. "qr": a real code to scan. */
  scene?: "qr"
  /** phone only: the Zoho mark beside the phone, and the sync between them */
  zoho?: boolean
  /** where the product is live, shown after the note */
  links?: { label: string; href: string }[]
  tags: string[]
  /** the device the recording plays in */
  device: "phone" | "laptop"
  /** which side the device sits on, from 901px up */
  side: "left" | "right"
}

/**
 * A project shown on the device it runs on: its recording loops in a phone or
 * a laptop while the section is on screen. No pin, the page keeps scrolling.
 * Reduced motion keeps the still poster. The copy gets the wider column.
 * The recordings are the real products, in their real colours: never recolour them.
 */
/** Stills of a product, one after the other, moving on only while they are on screen. */
function Stills({ screens, sizes, label, offset = 0, index }: { screens: string[]; sizes: string; label?: string; offset?: number; index?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(0)
  const count = screens.length

  useEffect(() => {
    const el = ref.current
    if (!el || count < 2 || index !== undefined || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let timer: number | undefined
    let delay: number | undefined
    const stop = () => {
      window.clearInterval(timer)
      window.clearTimeout(delay)
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        stop()
        if (!entry.isIntersecting) return
        // two sets side by side never change on the same beat
        delay = window.setTimeout(() => {
          timer = window.setInterval(() => setShown((i) => (i + 1) % count), 3600)
        }, offset)
      },
      { threshold: 0.35 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      stop()
    }
  }, [count, offset, index])

  return (
    <div ref={ref} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} className="absolute inset-0">
      {screens.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          sizes={sizes}
          className={`object-cover object-top transition-opacity duration-700 ${i === (index ?? shown) ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </div>
  )
}

export function HomeDeviceChapter({ id, video, poster, screens, phoneScreens, phoneVideo, phonePoster, syncAt, scene, zoho, links, tags, device, side }: Props) {
  const t = useTranslations("home")
  const locale = useLocale()
  const ref = useRef<HTMLVideoElement>(null)
  const phoneRef = useRef<HTMLVideoElement>(null)
  const [effect, setEffect] = useState(false)

  // one device answers the other: once the recording passes syncAt, the stills show the result
  useEffect(() => {
    const el = ref.current ?? phoneRef.current
    if (!el || syncAt === undefined) return
    let raf = 0
    const tick = () => {
      setEffect(el.currentTime >= syncAt)
      raf = requestAnimationFrame(tick)
    }
    const start = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(tick) }
    const stop = () => cancelAnimationFrame(raf)
    el.addEventListener("playing", start)
    el.addEventListener("pause", stop)
    return () => {
      stop()
      el.removeEventListener("playing", start)
      el.removeEventListener("pause", stop)
    }
  }, [syncAt])

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const videos = [ref.current, phoneRef.current].filter((v): v is HTMLVideoElement => v !== null)
    if (!videos.length) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLVideoElement
          if (entry.isIntersecting) el.play().catch(() => undefined)
          else el.pause()
        }
      },
      { threshold: 0.35 },
    )
    videos.forEach((v) => io.observe(v))
    return () => io.disconnect()
  }, [])

  const left = side === "left"
  const laptop = device === "laptop"
  const Device = laptop ? LaptopMockup : IPhoneMockup
  // the copy always gets the wider column: the recording supports it
  const cols = laptop || zoho
    ? left ? "grid-cols-[minmax(0,7fr)_minmax(0,6fr)]" : "grid-cols-[minmax(0,6fr)_minmax(0,7fr)]"
    : left ? "grid-cols-[minmax(0,5fr)_minmax(0,8fr)]" : "grid-cols-[minmax(0,8fr)_minmax(0,5fr)]"
  const size = laptop
    ? "w-full max-w-[700px] max-[900px]:max-w-[560px]"
    : zoho
      ? "w-[min(660px,100%)] max-[900px]:w-[min(460px,100%)]"
    : scene
      ? "w-[min(500px,calc((100svh-190px)*0.96))] max-[900px]:w-[min(420px,100%)]"
      : "w-[min(300px,calc((100svh-200px)*0.45))] max-[900px]:w-[min(280px,68vw)]"

  return (
    <section id={id} className="section-rule py-[clamp(80px,12vh,160px)]">
      <Shell>
        <div className={`grid items-center gap-(--gutter) max-[900px]:grid-cols-1 ${cols}`}>
          <figure className={`mx-auto max-[900px]:order-2 max-[900px]:mt-12 ${size} ${left ? "" : "min-[901px]:order-2"}`}>
            <div className={`relative ${zoho ? "aspect-[100/94] max-[900px]:aspect-[100/108]" : scene ? "aspect-[100/104]" : ""}`}>
              {scene === "qr" && <QrPlate locale={locale} hint={t(`${id}.scan`)} />}
              {zoho && <ZohoSync />}
              <div className={zoho ? "absolute right-0 top-0 w-[45%] max-[900px]:w-[52%]" : scene ? "absolute right-0 top-0 w-[46%]" : ""}>
                <Device>
                  {screens ? (
                    <Stills screens={screens} sizes="(max-width: 900px) 560px, 700px" label={t(`${id}.video_label`)} index={syncAt === undefined ? undefined : effect ? 1 : 0} />
                  ) : (
                    <video
                      ref={ref}
                      className="absolute inset-0 h-full w-full object-cover"
                      src={video}
                      poster={poster}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-label={t(`${id}.video_label`)}
                    />
                  )}
                </Device>
              </div>
              {(phoneScreens || phoneVideo) && (
                <IPhoneMockup className="absolute! right-[1%] bottom-[-7%] w-[19%] max-[900px]:w-[22%]">
                  {phoneVideo ? (
                    <video ref={phoneRef} className="absolute inset-0 h-full w-full object-cover" src={phoneVideo} poster={phonePoster} muted loop playsInline preload="metadata" aria-hidden="true" />
                  ) : (
                    <Stills screens={phoneScreens ?? []} sizes="160px" offset={1800} index={syncAt === undefined ? undefined : effect ? 1 : 0} />
                  )}
                </IPhoneMockup>
              )}
            </div>
          </figure>

          <div className="max-[900px]:order-1">
            <div data-anim="section-head">
              <span data-anim="section-meta" className="font-mono text-xs text-text-subtle">
                {t(`sections.${id}_meta`)}
              </span>
              <ParticleHeading className="mt-[clamp(1rem,2.5vh,1.5rem)] font-display font-semibold tracking-tight text-[clamp(2.25rem,min(4.6vw,7.2vh),4.75rem)] leading-[0.95]">
                {t(`sections.${id}_title`)}
              </ParticleHeading>
            </div>
            <p className="mt-[clamp(1rem,3vh,2rem)] max-w-[48ch] text-text-muted text-md leading-[1.6]">{t(`${id}.sub`)}</p>
            <p className="mt-4 max-w-[48ch] text-text-muted text-md leading-[1.6]">{t(`${id}.case`)}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <TechTag key={tag} tag={tag} />
              ))}
            </div>
            <div className="mt-[clamp(1.25rem,4vh,2.5rem)] flex flex-wrap gap-3">
              <Button variant="filled" href="#contact">
                {t(`${id}.cta`)}
              </Button>
            </div>
            <p className="mt-[clamp(1rem,3vh,2rem)] flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-text-subtle">
              {t(`${id}.note`)}
              {links?.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="keyboard-focus-ring inline-flex items-center gap-1 text-text transition-colors duration-200 hover:text-primary">
                  {link.label}
                  <IconArrowOut size={13} />
                </a>
              ))}
            </p>
          </div>
        </div>
      </Shell>
    </section>
  )
}
