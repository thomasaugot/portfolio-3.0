# Design log

**Read this before designing anything. Append to it after every attempt.**

Its only job is to stop me repeating a composition that has already been rejected. Skills
tell me what good looks like in general; this tells me what has already failed *here*, in
Thomas's own words.

Format: one entry per attempt. Keep it short. The verdict matters more than the reasoning.

---

## 2026-08-29 — standalone HTML demo, attempt 1

- **Subject:** coffee roastery landing page (I invented the brief).
- **Composition:** centred-ish hero, split hero grid, SVG roast-curve as the signature,
  marquee strip, asymmetric 12-col origins grid, full-bleed cobalt section, two plan cards.
- **Palette:** bone `#f2efe8` + cobalt `#1f3ea8` + ember `#d4491f`.
- **Verdict:** REJECTED. *"wtf is this shit"*. Sections below the hero rendered blank because
  content was gated behind a scroll-reveal script.
- **Lesson:** never gate content visibility behind JS. And I invented the subject, so the
  brief was wrong before a line of CSS was written.

## 2026-08-29 — standalone HTML demo, attempt 2

- **Subject:** type foundry specimen page (again invented).
- **Composition:** four weight/width lines as the hero, glyph wall grid, weights table,
  full-bleed blue pull quote, two licence boxes. Zero JS.
- **Palette:** paper `#e9e5dc` + blue `#2b4cd4` + signal `#e2513c`.
- **Verdict:** REJECTED. *"pfffff its terrible"*.
- **Lesson:** fixing the JS bug did not fix the design. Two invented briefs in a row.

## 2026-08-29 — RoleGate, attempt 1

- **Change:** 50/50 split became 62/38, gradient wash angles opposed (155deg/205deg),
  vertical rotated eyebrow on the seam, hairline under each headline that grew on hover.
- **Verdict:** REJECTED. *"is this a redesign???"* — correctly called out as a tweak, not a
  redesign. Also broke the permanent accent-line ban with the hairline.
- **Lesson:** changing ratios and angles is not a redesign. Vertical rotated labels are an
  agency cliché I had already been told to avoid.

## 2026-08-29 — RoleGate, attempt 2

- **Change:** diagonal clip-path seam, panels overlapping by 7vw, parallel cut angles.
- **Verdict:** REJECTED. Still the same two-photo-panel structure underneath.

## 2026-08-29 — RoleGate, attempt 3

- **Change:** dropped picture panels for two full-width stacked bands, photo at 70% opacity
  lifting to 100% on hover, headline to 8rem at 68% stretch, directional colour wash.
- **Verdict:** REJECTED, and worse than the original. *"MY OLD VERSION WAS BETTER THAN THIS
  CRAP"*. Reverted to the committed version.
- **Lesson:** four attempts, no visual reference, all rejected. Stop designing blind. Use
  `art-direct-web-design` to produce art direction, have Thomas render it, then build from
  the image with `build-from-design-image`.

## 2026-08-29 — RoleGate, attempt 4 (first with the log + gates in place)

- **Device found:** the waiting window. 14 days, 6 run, called the evening before. The one
  thing only this event has, and the old gate ignored it entirely.
- **Composition:** the window is drawn as 14 full-height columns across the whole screen at
  16% opacity — today's column lit cyan, weekends brighter, lay days faint. The two role
  choices sit ON that ground rather than being the ground themselves.
- **Risk named before building:** it becomes a calendar/admin screen instead of an entrance.
- **Verdict:** _pending_.
- **Note:** first attempt where the subject drove the composition rather than a decoration
  being added to a generic layout. Doors kept as flex children so expandRoleGate still
  collapses them.

---

## 2026-09-03 — Gallery (photocall), attempts 1-3

- **1. Flat 4-col grid** with two full-width buttons stacked above it.
  REJECTED: *"those buttons full span are terrible"*. The chrome was the loudest
  thing on a page whose subject is photographs.
- **2. Bento** of mixed cell sizes. REJECTED: *"most images are vertical and are
  trying to fit in a horizontal frame, its fucked up"*. Every photo here is a
  phone portrait; a bento forces some into landscape cells and `object-cover`
  crops away the subject. **A bento is wrong for uniformly portrait content.**
- **3. Timeline of competition days**, date set large with photos scrolling
  sideways beside it. REJECTED: *"meh, its boring and not nice, its not a
  gallery"*. Chasing the event's "device" (the waiting window) produced a
  SCHEDULE with pictures attached, not a gallery.

- **Lesson:** the subject here really is the photographs. The composition must
  make them big and let them dominate; structure that competes with them —
  buttons, dates, cell patterns — is what keeps getting rejected.


## Compositions now burned on this project

Do not reach for these again without a specific reason:

- Two equal (or near-equal) halves side by side
- The same structure with only the ratio changed
- Vertical rotated labels along a seam
- Hairlines under headlines, or any free-floating decorative line
- Full-bleed stacked bands with type over a dimmed photograph
- A signature element that is a data-graph in a bordered box
- A bento grid for uniformly PORTRAIT content (crops the subject)
- Chrome (buttons, headers) given more visual weight than the content itself

---

## 2026-09-17 — Live page (/directo): heat card promoted, marcador demoted

- **Problem named by Thomas:** *"we cant improve the design of the marcador? event he
  page. its a bit strange no?"*
- **Diagnosis:** six panels stacked at the SAME visual weight (same `--gradient-panel`,
  same radius, same inset-highlight shadow): now/next, heat card, fantasy invite,
  scoreboard, photo prompt, challenges. Nothing told the eye which mattered. Worse, the
  loudest element on the page was the SurfScores iframe — a black, square-cornered,
  foreign-typeface document — while our own live heat was four bare names in a thin card.
  That is the burned composition already at the foot of this file: *chrome given more
  visual weight than the content itself*.
- **Move 1 — lycra colour becomes the STRUCTURE of the heat card.** Not a 10px dot beside
  a name (unreadable at arm's length, in sunlight, on a cliff — the actual reading
  condition). A full colour block per rider, the colour NAMED inside it so it works
  without colour vision, position and country alongside. The heat card is now the only
  panel on the page carrying display type.
- **Move 2 — the marcador is introduced as a CITED SOURCE, not a centrepiece.** Its
  `text-heading` headline dropped to a quiet `eyebrow` ("MARCADOR OFICIAL"), and the
  iframe sits in a padded frame with the page's own radius and seam, so the board's black
  ground no longer meets our navy at a hard line that read as a rendering fault. Height
  went from a flat 600px to `min(560px,68svh)` — the fixed value left a tall dead black
  block inside the frame on a phone.
- **Risk named before building:** promoting our own provisional field over the official
  board could imply OUR numbers are authoritative. Mitigated: the provisional notice stays
  on the card, and the board keeps the "Resultados por SurfScores.com" attribution.
- **Verdict:** _pending Thomas's review._
- **Note:** the iframe is cross-origin, so its interior can never be restyled. Framing it
  is the only lever available — worth remembering before anyone tries again.

---

## 2026-12-06 — tom-dev hero: replacing the terminal, proposal stage

- **Proposed:** A) laptop + phone playing two real client products (Materia Prima CMS,
  Dos×Dos app); B) the Cinder film full-bleed behind the headline; C) headline cycling
  "websites / apps / dashboards" with the device swapping to match.
- **Verdict:** all three REJECTED before building. *"i dont like to have a project featured in
  my hero. first of all because of the design. my web has its own design, and putting a big
  project piece in there would break it"*.
- **Lesson:** the hero of helloimtom.dev stays in the site's OWN visual language (near-black,
  lime, mono, square, blueprint grid, wire outlines). No client or concept project, no device
  mockup, no project footage in the hero. Projects have their own sections lower down.

## 2026-12-06 — tom-dev hero: the terminal STAYS

- **Proposed next:** keep the terminal with client-facing content / a self-drawing blueprint /
  type only. A preview page with the three was being built.
- **Verdict:** stopped mid-build. *"i can already tell my terminal should stay. lets fix the
  data it shows if you want"*. Preview page removed.
- **Done:** only the terminal's lines changed (what he builds, how it works, price, status).
- **Lesson:** the hero terminal is his, on purpose. Do not propose replacing it again; change
  what it says, not what it is.

## 2026-12-06 — tom-dev home: the project sections (phone, phone, laptop)

- **Complaint:** *"the mockups look a bit boring"*, then *"the last laptop mockup looks terrible,
  the projects are too prominent, that breaks my design"*. The cause, in his words: *"the issue
  are the colors… the web is full light mode, white beige in it. it breaks my design"*.
- **REJECTED, in order:**
  1. Recordings in the site's own flat window (terminal frame) instead of devices:
     *"i hate it. we dont even recognize smartphones now"*. *"people need to understand the
     device, so we defo need mockups"*.
  2. The Materia Prima dashboard recording colour-converted to dark: *"did you just turn some
     real projects into dark mode? … we cant break them they are what they are"*.
  3. That one section on the site's light theme so the white dashboard sits on cream:
     *"no light mode anywhere!!!!"*.
  4. The silver CSS laptop: *"the laptop looks terrible"*.
- **Built:** the laptop section now shows Phoenix on the Beach (a CMS client site with a dark
  interface), three stills crossfading; the laptop is redrawn in dark graphite; copy column
  wider than the device. Materia Prima's copy (`cms_materia_prima`) and recording are kept aside.
- **Verdict:** _pending._
- **Lessons:** real device mockups always. Never recolour, dim or restyle a client's product.
  Never a light section on the dark page. When a project's colours fight the page, the answer
  is WHICH project is shown, not a treatment. Materia Prima's dashboard is locked to a light
  theme in its own config, so it cannot be the home page's laptop piece.

## 2026-12-06 — tom-dev home: the content-management section, continued

- **REJECTED after the Phoenix swap:** laptop + phone both showing the public site (*"this is not
  what i asked for"*: he wants the public site AND the admin panel); admin stills on the laptop
  with the public site on the phone (*"confusing. we miss the public facing screen"*); two
  overlapping laptops with labels (*"the admin side shows nothing its boring and too weird…
  horrible"*); removing the phone (*"where is the phone gone"*); two unrelated screens
  (*"we dont understand the point of the section"*).
- **Built:** cause and effect. Phone = the admin panel, a recording of an organiser entering a
  round's results and saving. Laptop = the public leaderboard, which changes from "before" to
  "after" at the moment of the save. Recorded from a local copy of the Phoenix code on invented
  demo teams (never the live site).
- **Verdict:** _pending._
- **Lessons:** laptop AND phone stay. A static admin table is boring: the admin must be seen
  doing something, and the public screen must visibly answer it.
- **Corrected the same day:** *"its not possible we cant have the admin panel on the phone"*, and
  *"i want to see the admin panel and also the public facing site on the desktop, then on the
  mobile only the public facing"*. Also *"wtf is this orange stuff"* (the panel's own
  unsaved-changes bar, hidden for the recording).
- **Final build:** laptop = one film (public leaderboard, admin panel where results are entered
  and saved, public leaderboard updated). Phone = public leaderboard only, changing at the save.
- **Lesson:** the admin panel NEVER goes on the phone. Laptop carries admin + public, phone
  carries public only.

## 2026-12-06 — Home device chapters, scenes

- REJECTED: Montadores phone on a "route plate" (zigzag line with five labelled stops, drawn in sync with the recording). Thomas: "i haaaaate what you did for the dosxdos montadores one". A diagram next to a product reads as a wireframe.
- REJECTED: step labels and "recorded with demo data" captions under the phones. "they are weird no one will read them and we dont even understand them". No legends under the app phones.
- KEPT so far: Cinder film inside the shared laptop (phone mockup under 768px); QR plate with a real code beside the Hola Cracovia phone.
- CURRENT: Montadores as three phones (sign-in and routes-by-island stills tilted behind the recording) on the grid plate. Its screens stay white: the app is light-only, never recolour it.
- Thomas likes the "In production since 2026." line; it now carries the live links (App Store, Google Play; Phoenix site on the CMS chapter). Copy mentions the Zoho CRM sync.
- REJECTED: Montadores as three phones. "why 3 screens??? wtf". One phone per app.
- CURRENT: one phone beside a plate carrying the El Hierro silhouette (the app's own island shape, used as a mask) with one lime pin. No legends under any device, CMS included. Copy explains the Zoho CRM round trip.
- REJECTED: island silhouette plate ("this weird svg island shit doesnt represent what it does") and a drawn CRM record card filling in ("this is horrible, i hate it"). No invented objects or mock UI next to a real product.
- CURRENT: Montadores phone alone, turned in 3D perspective, standing in a soft light of the app's own aubergine. The CRM sync is explained in the copy only.
- REJECTED: tilted phone on a coloured light ("you just tilted a fucking mockup") and a small Zoho tile with two data tracks ("i still dont get it, the whole layout and stuff is fucked"). Decoration without meaning, and cramped diagrams, both fail.
- CURRENT: same layout as the activation chapter (plate + phone at the same size): the Zoho logo large on the plate, "Zoho CRM", one line saying jobs come from it and reports go back.
- REJECTED: push-notification banners beside the phone ("wtf is that"), and a splash-colour plate idea never shown. Thomas: "where is the sync even featured???? i told you what needs to be there". The Zoho CRM sync is THE subject of the Montadores chapter: it must be in the picture, the title and the first line. Old title "Apps for the people who don't sit at a desk" was "strange"; old description did not reflect the app.
- CURRENT: plate beside the phone reads top to bottom: Zoho mark ("Zoho CRM, at the office"), lime sync symbol, the app's real mark ("Montadores, on the phone"), one line. Title "Mobile apps in sync with your office."
- REJECTED: Zoho mark + lime sync symbol + app mark on the plate ("wtf is this shit"). Every drawn plate beside the Montadores phone has been rejected (route, island, CRM card, tracks, logo, logos + sync). Stop drawing things next to this phone. Only real screens are left to try: the real CRM on a laptop and the same job on the phone, like the Phoenix chapter. That needs Thomas's yes (production CRM).
- CURRENT (holding state): Montadores phone alone with its recording; title "Mobile apps in sync with your office."; copy explains the Zoho CRM sync.
- Thomas refused any recording of the production Zoho ("no. no way"). CURRENT: Montadores as laptop + phone, like the Phoenix chapter. The laptop shows a drawn office job list (not Zoho's real screen); the phone in front plays the real recording; when the recording reaches the job report, the first row turns "Reportado" in lime. Title "Mobile apps that sync with your CRM." Verdict pending (he saw a half-loaded state first: "pero que coño es eso").
- REJECTED: laptop with a drawn office job list + phone in front ("its shit").
- CURRENT (not yet seen on screen, dev server was down): the phone with its recording in front of a terminal window like the hero's, titled "zoho-crm ⇄ montadores", where each exchange (crm → app, app → crm) is logged when the recording reaches it. components/pages/home/SyncLog.tsx.
- REJECTED: terminal sync log behind the phone ("i hate it so bad"), aubergine splash plate with the app logo ("its wooooorse"). An interactive "you're the office, send a job" plate was built but replaced before a verdict.
- Thomas's own direction: "just do something with the zoho crm logo". CURRENT: the four squares of the Zoho mark, outlined in Zoho's colours, run across the scene and drift slightly; the phone stands in the middle of the chain; "ZOHO CRM" in small mono under the first square.
- REJECTED: Zoho squares in Zoho's colours behind the phone ("omfg noooo", "i hate the colors", "nothing shows the sync relation"). His rules for this chapter: the Zoho logo is WHITE, the sync relation between logo and app must be visible, the phone must be big (his browser is ~1190x605: a height-based size limit made it tiny).
- CURRENT: white Zoho mark on the left, lime sync sign with data squares travelling both ways, big phone on the right. No plate, no text in the scene.

## 2026-12-06 — Stack section
- Thomas: "with only two stats it looks off", and "telling i speak 3 languages, in a stack section, just doesnt make sense". The languages stat is gone from this section.
- CURRENT: one board of unequal cells (12 columns): Frontend wide + "4 years", Backend | Mobile, Content | AI | project count (counted from WORK_SLUGS, not typed). Group names in the display face, no uppercase micro-labels. Verdict pending.
- REJECTED: "13 projects on this site" as the second figure. Thomas: "it makes it sound like very little". Now the count of tools on the board (counted from the buckets).
- REJECTED: "33 technologies in the stack". Thomas: "pointless as fuck". No filler figure: the board keeps one figure only (4 years), beside Frontend; Backend | Mobile; Content | AI.

## 2026-12-06 — Work pages
- Thomas: the mockups on /work and the case studies "look much better and bigger on the home". The old flat browser/phone frames are gone: both pages now use the home's LaptopMockup and IPhoneMockup, sized to fill the panel (work panel 46%).
- Thomas: "remove the counter. i dont want to focus on 13, it brings no value and serves against me". No project count anywhere (work page header, home "[ PROJECTS ]" label, stack). Never show a count of projects again.
- Thomas on the work page: the copy is "perfect as it is" (project type as title, client under it: never swap them); "the issue is the layout and design". Real clients first, the two concepts last (agreed).
- REPLACED: the split screen (sticky preview left, list of rows right with its own inner scroll, preview only on hover, 3px lime bar on hover). CURRENT: a normal scrolling page. Lead project across the full width in a big laptop, then rows of two unequal cells (7/5 then 5/7), the narrow one hanging lower; every project shown in its device on a plate, title under it; the contact line closes the board. Verdict pending.
- REJECTED, hard: the scrolling board of tiles ("WHAT THE FUCK HAVE YOU DONE"). The split screen (sticky preview left, list right) is Thomas's and stays: it is back, with the big home mockups, no counter, real clients first. Never replace the structure of this page; improve inside it.
- Thomas: "I NEVER SAID REVERT", then "REDESIGN". Putting the split screen back was the wrong answer to his rejection of the tile board: never go back to the old one, build the next.
- CURRENT (third version): a stage on the left (56%) holding the active project in the big laptop/iPhone, pinned while the list scrolls; the list is the page itself (no inner scroll, no arrow buttons, no row borders, no lime bar): titles dimmed, the one crossing the middle of the window lit and shown on stage; hover and focus pick one too. Client and live link under the device. Under 901px every project carries its own device plate. Verdict pending.
- Case study pages: same stage as the work list (56%, pinned, big device), text beside it with no divider rules. Verdict pending.
- Thomas: the two concept sites "shouldn't be at the end of the list, mix them up". Order now: Materia Prima, Frontón King, Halden, Binter, Dos×Dos web, Montadores, Cinder, then the rest. Not first, not last.

## 2026-12-06 — Hero
- Thomas: hero "a tiny bit too cramped, too much in there"; eyebrow removed on desktop (kept under 901px).
- Thomas: "the terminal is too tall for the content it holds". It now hugs its lines and sits centred beside the headline, no longer stretched to the column height.
- Thomas: "we dont need the same info twice on this hero". Removed the where/local time/response strip under the hero, the terminal whoami block, and on desktop the part of the paragraph that repeated what the terminal lists (phones keep the full paragraph, they have no terminal). Each fact now appears once.
