# helloimtom.dev review, 6 Dec 2026

Looked at: the local dev server (port 3000) in English, home at 1440 and 390, work list, one case
study (Frontón King), blog index; the sitemap, robots, page heads, the copy in `locales/en`, and the
code for slop signals. Nothing was changed. Not looked at: FR and ES on screen, 768 width, a blog
post page, the 404 page, and production robots (local always blocks, by design).

## Verdict in five lines

1. **Light slop, not heavy.** The site has a real identity (near-black, lime, mono + Space Grotesk,
   square corners, bracket labels). No purple gradients, no emoji, no pulsing. Polish mode, not redesign.
2. **The real problem is length and sameness, not slop.** The home is 21 screens on desktop and
   35 on a phone, and five sections in a row use the same "bracket label, big title, grid of bordered cells".
3. **The best thing on the site (the Cinder film and the three device chapters) starts on screen 4.**
   The hero shows a terminal instead.
4. **The blog gives its search value away:** 11 of 12 posts declare Medium as the original.
5. **A handful of real SEO and trust bugs,** listed in section 1. Most are small fixes.

## 1. Bugs and facts to fix (no taste involved)

| # | What | Where | Why it matters |
|---|---|---|---|
| 1 | `<html lang="en">` on every page, including `/fr` and `/es` | `app/layout.tsx` | Google and screen readers are told the French and Spanish pages are English |
| 2 | The cookie banner covers the bottom half of a phone screen and about a fifth of desktop, over the hero buttons | `CookieBanner.tsx` | On a phone, the first visit shows the headline and a cookie box. "Start a project" is hidden |
| 3 | 11 of 12 blog posts have their canonical pointing to Medium | `blog/[slug]/page.tsx`, post frontmatter | Google credits Medium, not you. Only one post is in the sitemap |
| 4 | Posts with no translation are served in English under `/fr/blog/…` and `/es/blog/…`, with hreflang saying they are French and Spanish | blog fallback | Wrong language signal |
| 5 | Home title reads "Thomas Augot — Full-stack developer… \| Thomas Augot" | title template + `HOME_SEO` | Name twice, wastes the title |
| 6 | Sitemap gives today's date as "last modified" on 48 of 51 URLs, on every request | `app/sitemap.ts` | Google learns to ignore the date |
| 7 | Work slugs are listed by hand in two files that must be kept in sync | `sitemap.ts`, `work/[slug]/page.tsx` | One forgotten edit and a project is missing from the sitemap |
| 8 | Numbers disagree: "20+ projects delivered", "13 selected projects", 14 entries in the list, two projects both numbered W/05 | `locales/*/home.json` | Sarah (the CTO persona) will notice. Is "20+" a number you can back? |
| 9 | Durand link says `cmdurand.com` but opens `cmdurand-2-0.vercel.app`; ARECO opens `areco-nextjs.galagaagency.com` | `home.json` work entries | Looks like staging links |
| 10 | FAQ says "For bigger scopes I bring in trusted collaborators" and "Europe, the Americas, Asia"; llms.txt says "writes all the code himself" and Europe | `home.json` faq, `llms.txt` | Two stories. The FAQ is hidden today but feeds the chat and will come back |
| 11 | llms.txt lists 9 services, the home shows 8 (brand activations is not in the grid) | `llms.txt`, `home.json` | Small mismatch |
| 12 | Labels and captions are 10 to 12px in `#6b685f` on `#0b0b0a`, about 3.5:1 | `--color-text-subtle`, `.text-label`, `.text-eyebrow` | Below the 4.5:1 minimum, on a site with an article about scoring 100 on accessibility |
| 13 | One resource returns 404 on the home page | not identified yet | To track down |
| 14 | Dead files: `HeroBackdrop`, `HomeFAQ`, `HomeNewsletter`, `HomeWork`, `HomeWriting`, `ui/Input`, `ui/JargonTag`, `ui/Modal` | `components/` | Unused. Remove, or bring back on purpose (FAQ) |

How the sitemap works today, in short: `app/sitemap.ts` builds 51 URLs: home, work list, 13 case
studies and blog list, each in three languages with hreflang, plus the one post that is not on
Medium. `/privacy` is left out (fine). `robots.ts` blocks everything outside production and allows
all but `/admin`, `/api/`, `/_next/` in production. `proxy.ts` serves `/` and `/work` as English
without a redirect; the canonical tag points to `/en/...`, so that is safe. Structure is sound;
points 1, 3, 4, 6 and 7 are what is wrong with it.

## 2. Unslop audit

Signs found, worst first:

| Sign | Where |
|---|---|
| Hero is two equal halves, text left and a terminal right (`whoami`, `cat stack.json`). The terminal is the developer-portfolio default, it is on your own burned list (two equal halves), and it talks to developers while the copy next to it talks to business owners. It is hidden on phones, so the phone hero has no visual at all | `HomeHero`, `HomeTerminal` |
| Headline would fit any developer: "I build production-ready web apps fast and well" | `hero.h1*` |
| Lit grid, radial glow and a glowing scan line behind the hero | `.hero-grid`, `.hero-glow`, `animations.css:125-140` |
| Uppercase tracked labels everywhere: 63 uses in 32 files. The bracket label is your signature, but it is on every section, every stat, every fact row and every caption | `.text-label`, `.text-eyebrow` |
| Same section five times: Services, Why me, Process, Stack, Testimonials are all a bracket label, an offset title and a grid of hairline cells | home |
| Four stat cards, one of them an unverifiable count ("20+") | `HomeStack` |
| Two equal testimonial cards | `HomeTestimonials` |
| Tech tags three times over: under each of 8 services, under each showcase, then about 40 more in Stack | home |
| Italic serif used for emphasis in three places ("and well.", "where summer never ends.", "I'm listening.") | hero, about, contact |
| Portrait is a small cut-out on a white square that does not blend into the dark page | `HomeAbout` |
| One giant dim word in the footer | `FooterWordmark` |
| Small ones: `transition-all` in the cookie switch and the case-study dots, `hover:scale` on the walking bot and blog covers, glow on the status dot, `S/01`, `D/01`, `W/01` numbering on everything | various |

What is not slop and should stay: the palette, the type pairing, the square corners, the Cinder
film, the phone and laptop chapters, the places-lived globe, the case study writing.

**Direction (the five lines the skill asks for, taken from the site as it is):**

- **Product.** One freelance developer in Fuerteventura who builds websites, apps and dashboards for businesses in the Canaries, Spain and France, at a fixed price.
- **Character.** Direct, hands-on, a little restless.
- **World.** A workshop at night: dark bench, one lime work light, real products on the bench.
- **Moments.** The scroll film and the devices playing real apps. Nothing else needs to be loud.
- **Signature.** The bracket label, used once per section and nowhere else.

## 3. Structure and organisation

The home has 16 blocks in this order: hero, clients, services (8), Cinder film, activation, mobile
app, CMS, all work, why me, process, stack, testimonials, about, contact, blog, socials.

| Problem | Suggestion |
|---|---|
| Contact is block 14 of 16; blog and socials come after it | Contact last. Socials into the footer. Blog banner before contact or only on `/blog` |
| Services (8 cells of text and tags) come before any proof | Lead with the film and the device chapters, then services |
| Services and the three device chapters say the same things twice (mobile apps, CMS, scroll sites) | Each device chapter IS the service. Keep the other five as a short list |
| "Stack" is a section for developers on a page for clients | Move it to About or to the case studies. Keep it for Sarah on `/work` |
| Price ("from €1,500") only appears inside process step 2 and an About fact row | Say it once, clearly, near the first call to action. Carmen looks for it |
| The FAQ is written, good, and hidden | Bring it back before contact, and turn the FAQ markup back on with it |
| On a phone, services alone take about 7 screens and process cards wrap at 20 characters because the number has its own column | Collapse services to titles that open; put the step number above the title on phones |
| Nav has 7 links, 5 of them anchors on the home | Work, Services, About, Blog and one "Start a project" button |
| Work list: the two fictional concepts (Cinder, Halden) come first, and each row's title is the project type, with the client in small print | Real clients first (Binter, Frontón King, Materia Prima). Client name as the title |
| Case studies end on previous/next, with no outcome and no call to action (from the Frontón King page) | One line of result where there is one, and "Have something like this?" at the end |

## 4. Content

| Problem | Suggestion |
|---|---|
| Hero headline is generic; the true differentiators are further down (one person, fixed price, you own everything, three languages, island invoicing) | Build the headline from those. Example: "Websites and apps for your business, built by one person, at a fixed price" |
| Each service text has two voices glued together: one plain sentence for the owner, then a list of jargon | Keep the plain sentence. The jargon is already in the tags |
| Both testimonials come from colleagues at past jobs, not from clients. None from Binter, Dos×Dos, Materia Prima or Frontón King | Ask two current clients for two lines each. This is the biggest trust gap |
| The blog is all developer tutorials in English. Your clients search in Spanish and French for other things | Two or three client articles in ES and FR (what a website costs in the Canaries, IGIC and invoicing a mainland company, who owns your site). Keep the dev posts for technical buyers |
| "30-something", "Slack at 2pm, deploys at midnight", "Claude Design" as a service tag | Small tone and clarity fixes |

## 5. What I would do, in order

1. **Fix section 1** (lang, cookie banner size, title, sitemap dates, links, numbers, contrast). Half a day, no design risk.
2. **Decide the blog canonical.** Own the posts here and set Medium to point back, or accept that the blog earns nothing in search.
3. **Reorder and shorten the home** (section 3). Same content, about a third shorter.
4. **New hero:** the film or a device as the visual, a headline from the real differentiators, price in view.
5. **Break the five identical sections** so each has its own shape, and cut the labels and tags back.
6. **Client testimonials and two client-facing articles** (needs you, not me).

## Decisions I need from you

- Hero: is the terminal something you want to keep, or can it go?
- "20+ projects delivered": real number, or remove?
- Blog: canonical here or on Medium?
- Footer giant wordmark and the italic serif accents: yours on purpose, or fair game?
- Do the testers (Carmen, Julien, Sarah, el-rompedor, el-critico) get a run before or after the changes?
