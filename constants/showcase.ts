/**
 * The Cinder recording, the build only: two patties under the cheese, the bun
 * landing, then the burger stacked with every layer labelled, stopping just
 * before the menu slides in (13s to 19.4s of the live-site recording, 8 frames
 * per second). Played slowly rather than racing through the whole site.
 */
export const SHOWCASE_FRAME_COUNT = 51

/** Scroll distance of the pin, in % of the viewport height. ~11 frames per screen. */
export const SHOWCASE_PIN_LENGTH = 450

/** Pixel width of each recorded frame. */
export const SHOWCASE_FRAME_WIDTH = 1280

export const SHOWCASE_FRAMES = Array.from(
  { length: SHOWCASE_FRAME_COUNT },
  (_, i) => `/assets/videos/cinder-burger/${String(i + 1).padStart(4, "0")}.webp`,
)

export const SHOWCASE_LIVE_URL = "https://cinder-rouge.vercel.app"
export const SHOWCASE_DOMAIN = "cinder-rouge.vercel.app"
export const SHOWCASE_CASE_STUDY_SLUG = "cinder"
export const SHOWCASE_TAGS = ["GSAP ScrollTrigger", "Lenis", "Canvas", "React 19", "Gemini"]

/** The Hola Cracovia recording, played in a phone on the home page (local app, demo data). */
/** The dark part of that recording: the box opens, then the gift ticket. The full one (hc-activation.mp4) starts on white screens. */
export const ACTIVATION_VIDEO = "/assets/videos/hc-activation-box.mp4"
export const ACTIVATION_POSTER = "/assets/videos/hc-activation-box-poster.webp"
/** second at which the ticket replaces the box */
export const ACTIVATION_STEPS = [1.7]
export const ACTIVATION_TAGS = ["Next.js 16", "Supabase", "PWA", "QR codes", "Live dashboards"]

/** Dos×Dos Montadores, its real screens animated in a phone on the home page. */
export const MONTADORES_VIDEO = "/assets/videos/dxd-montadores.mp4"
export const MONTADORES_POSTER = "/assets/videos/dxd-montadores-poster.webp"
/** seconds at which the recording reaches the routes, the jobs, a job, then the notifications */
export const MONTADORES_STEPS = [1.7, 3.6, 5.2, 7.6]
export const MONTADORES_TAGS = ["React Native", "iOS", "Android", "Zoho CRM", "Push notifications", "GPS"]
export const MONTADORES_LINKS = [
  { label: "App Store", href: "https://apps.apple.com/app/id6761432320" },
  { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.dosxdos.appmontadores" },
]
/**
 * The content-management chapter shows Phoenix on the Beach, a client site with a dark
 * interface (a product is never recoloured to fit the page).
 * Laptop: one film, the public leaderboard, then the admin panel where an organiser enters a
 * round's results and saves, then the public leaderboard updated.
 * Phone: the public site only. It opens on the hero, so the site is recognised, and moves
 * to the updated leaderboard at CMS_SYNC_AT.
 * The admin panel is never shown on the phone.
 * Recorded from a local copy of the project running on invented demo teams, never from the
 * live site or its data.
 */
const POB = "/assets/images/portfolio/phoenix-on-the-beach"
export const CMS_VIDEO = "/assets/videos/pob-cms-2.mp4"
export const CMS_POSTER = "/assets/videos/pob-cms-2-poster.webp"
export const CMS_PHONE_SCREENS = [`${POB}/mobile/local-hero.webp`, `${POB}/mobile/local-leaderboard.webp`]
/** seconds into the laptop film: just after "Guardar" is clicked (7.82s) */
export const CMS_SYNC_AT = 8.05
/** seconds at which the laptop film moves to the admin panel, then back to the public site */
export const CMS_STEPS = [2.2, 10.0]
export const CMS_TAGS = ["Next.js", "Supabase", "Admin panel", "Live leaderboard", "GSAP"]

/** The Materia Prima dashboard recording (a light interface): kept, not on the home page for now. */
export const MP_CMS_VIDEO = "/assets/videos/mp-cms.mp4"
export const MP_CMS_POSTER = "/assets/videos/mp-cms-poster.webp"

/** Section that follows the film on the home page: where "Skip the film" lands. */
export const SHOWCASE_NEXT_ID = "activation"

export const CMS_LINKS = [{ label: "phoenixonthebeach2026.es", href: "https://phoenixonthebeach2026.es" }]
