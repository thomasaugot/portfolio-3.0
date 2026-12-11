"use client"

import { usePageReady } from "@/hooks/usePageReady"
import { useGSAPAnimations } from "@/hooks/useGSAPAnimations"
import {
  initHeroReveal,
  initSectionReveals,
  initServiceCardsReveal,
  initProcessReveal,
  initStackReveal,
  initWorkReveal,
  initTestimonialsReveal,
  initAboutReveal,
  initSectionRules,
  initSectionMeta,
  initWireOutlines,
  initProcessRail,
  initDifferenceReveal,
} from "@/utils/animations/scrollReveals"
import { HomeHero } from "@/components/pages/home/HomeHero"
import { HomeClientMarquee } from "@/components/pages/home/HomeClientMarquee"
import { HomeServices } from "@/components/pages/home/HomeServices"
import { HomeWorkIntro } from "@/components/pages/home/HomeWorkIntro"
import { HomeShowcase } from "@/components/pages/home/HomeShowcase"
import { HomeDeviceChapter } from "@/components/pages/home/HomeDeviceChapter"
import {
  ACTIVATION_POSTER,
  ACTIVATION_TAGS,
  ACTIVATION_VIDEO,
  MONTADORES_POSTER,
  MONTADORES_LINKS,   CMS_LINKS,
  MONTADORES_TAGS,
  CMS_PHONE_SCREENS,
  CMS_POSTER,
  CMS_VIDEO,
  CMS_SYNC_AT,
  CMS_TAGS,
  MONTADORES_VIDEO,
} from "@/constants/showcase"
import { initShowcaseScrub } from "@/utils/animations/showcase-scrub"
import { HomeDifference } from "@/components/pages/home/HomeDifference"
import { HomeProcess } from "@/components/pages/home/HomeProcess"
import { HomeStack } from "@/components/pages/home/HomeStack"
import { HomeAllWork } from "@/components/pages/home/HomeAllWork"
import { HomeTestimonials } from "@/components/pages/home/HomeTestimonials"
import { HomeAbout } from "@/components/pages/home/HomeAbout"
import { HomeContact } from "@/components/pages/home/HomeContact"
import { HomeSocials } from "@/components/pages/home/HomeSocials"
import { HomeBlogBanner } from "@/components/pages/home/HomeBlogBanner"

interface Post { slug: string; title: string; cover: string | null; readingMin: number }

export function HomePageClient({ latestPosts }: { latestPosts: Post[] }) {
  usePageReady()

  useGSAPAnimations(() => ({
    critical: [initHeroReveal],
    raf: [
      initSectionReveals,
      initServiceCardsReveal,
      initProcessReveal,
      initStackReveal,
      initWorkReveal,
      initTestimonialsReveal,
      initAboutReveal,
      initSectionRules,
      initSectionMeta,
      initWireOutlines,
      initProcessRail,
      initDifferenceReveal,
      initShowcaseScrub,
    ],
  }))

  return (
    <div>
      <HomeHero />
      <HomeClientMarquee />
      <HomeServices />
      <HomeWorkIntro />
      <HomeShowcase />
      <HomeDeviceChapter id="activation" video={ACTIVATION_VIDEO} poster={ACTIVATION_POSTER} tags={ACTIVATION_TAGS} scene="qr" device="phone" side="left" />
      <HomeDeviceChapter id="montadores" video={MONTADORES_VIDEO} poster={MONTADORES_POSTER} zoho tags={MONTADORES_TAGS} links={MONTADORES_LINKS} device="phone" side="right" />
      <HomeDeviceChapter id="cms" video={CMS_VIDEO} poster={CMS_POSTER} phoneScreens={CMS_PHONE_SCREENS} syncAt={CMS_SYNC_AT} tags={CMS_TAGS} links={CMS_LINKS} device="laptop" side="left" />
      <HomeAllWork />
      <HomeDifference />
      <HomeProcess />
      <HomeStack />
      <HomeTestimonials />
      <HomeAbout />
      <HomeContact />
      <HomeBlogBanner posts={latestPosts} />
      <HomeSocials />
    </div>
  )
}
