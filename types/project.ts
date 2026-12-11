export interface Project {
  n: string
  slug: string
  client: string
  tag: string
  type: string
  year: string
  cover: string
  cover2?: string
  mobileCover?: string
  domain: string
  kind: "web" | "mobile"
  href?: string
  /** Optional second live URL (e.g. a companion app) */
  href2?: string
  domain2?: string
  gallery: {
    desktop: string[]
    mobile: string[]
  }
  /** A recording of the project, played in its device wherever the project is shown */
  video?: {
    /** shown on the laptop; on the phone when `kind` is "mobile" */
    src: string
    poster: string
    /** the same scroll recorded on a phone, played in a phone frame over the browser */
    mobile?: { src: string; poster: string }
    /** what the loop shows, for screen readers */
    label: string
    /** playback speed; recordings of a slow scroll read better sped up */
    rate?: number
    /** The case study shows the gallery too, once the recording has played for this many seconds.
     *  Left out: the recording loops alone. */
    galleryAfter?: number
  }
}
