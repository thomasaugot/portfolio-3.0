/**
 * What plays on each /services sheet, by service id (locales/<l>/services.json): a short cut of
 * Thomas's own recordings, only the moment that is that service. No device frame, no project name.
 * Cut from public/assets/videos/<source>.mp4 with ffmpeg (start and length in seconds below).
 */
export interface ServiceClip {
  /** the clip; none for a still */
  video?: string
  poster: string
  /** recorded on a phone: shown at full height instead of filling the width */
  tall?: boolean
}

const DIR = "/assets/videos/services"
const clip = (id: string, tall = false): ServiceClip => ({ video: `${DIR}/${id}.mp4`, poster: `${DIR}/${id}-poster.webp`, tall })

export const SERVICE_CLIPS: Record<string, ServiceClip> = {
  websites: clip("websites"), // dosxdos-web-live 0-12: a company site
  shops: clip("shops"), // ECC Yachts booking, recorded locally with mocked Bokun data: trip, guests, date, time, details, payment
  mobile: clip("mobile", true), // dxd-montadores 0-9.8: the installers' app
  business: clip("business"), // binter-live 4-18: the field operations app
  events: clip("events", true), // fronton-king-live-mobile 0-15: the championship app, live heats
  film: clip("film"), // halden-live-light 0-14: the scroll film
  ai: clip("ai"), // the Gloci qualification chat, recorded locally with scripted replies
  // hosting has no recording: it is the terminal in HostingTerminal.tsx
  rescue: { poster: `${DIR}/rescue-poster.webp` }, // his own code open in VS Code
}

/**
 * Servers and domains: the session typed in the terminal, in order. A command is typed letter by
 * letter after the prompt; its output lines appear at once. The names are generic on purpose.
 */
export interface TerminalStep { prompt: string; command: string; output: { text: string; tone?: "ok" | "muted" }[] }

/** what macOS Terminal shows before the first prompt, and the two prompts: the Mac, then the server */
export const TERMINAL_HEADER = "Last login: Fri Dec 11 09:12:40 on ttys000"
const MAC = "thomas@MacBook-Air ~ %"
const VPS = "deploy@vps-01:~$"

export const HOSTING_SESSION: TerminalStep[] = [
  { prompt: MAC, command: "ssh deploy@vps-01", output: [{ text: "Welcome to Ubuntu 24.04 LTS", tone: "muted" }] },
  {
    prompt: VPS,
    command: "docker compose ps",
    output: [
      { text: "NAME      STATUS          PORTS", tone: "muted" },
      { text: "proxy     Up 41 days      0.0.0.0:443->443/tcp", tone: "ok" },
      { text: "web       Up 41 days      3000/tcp", tone: "ok" },
      { text: "db        Up 41 days      5432/tcp", tone: "ok" },
    ],
  },
  {
    prompt: VPS,
    command: "docker compose pull web && docker compose up -d web",
    output: [
      { text: "web Pulled", tone: "muted" },
      { text: "Container web  Recreated", tone: "muted" },
      { text: "Container web  Started", tone: "ok" },
    ],
  },
  { prompt: VPS, command: "certbot renew --quiet && echo renewed", output: [{ text: "renewed", tone: "ok" }] },
  { prompt: VPS, command: "dig +short yourbusiness.com", output: [{ text: "203.0.113.24", tone: "ok" }] },
  {
    prompt: VPS,
    command: "ls /backups | tail -3",
    output: [
      { text: "db-2026-12-09.sql.gz", tone: "muted" },
      { text: "db-2026-12-10.sql.gz", tone: "muted" },
      { text: "db-2026-12-11.sql.gz", tone: "ok" },
    ],
  },
]
