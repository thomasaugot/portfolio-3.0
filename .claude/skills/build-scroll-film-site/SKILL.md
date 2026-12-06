---
name: build-scroll-film-site
description: Build a "3D" scroll-driven website where the reader's scroll plays a continuous film (the Halden private-jet site, the Cinder burger concept, the tom-dev showcase). Covers generating the footage as chained AI clips with Gemini Omni, cutting it into frame sequences, the canvas frame-sequence engine, pinning and scrubbing with GSAP, phones and tall screens, free stock fallback, cost, and the design mistakes that got rejected. Invoke when asked for a scroll-driven / scrollytelling / "3D like this reel" site, a scroll-scrubbed video, an Apple-style image-sequence section, or when an existing one stutters, double-exposes, will not pin, or crops its subject on mobile.
---

# Scroll-driven film sites

The "3D" in these reels is almost never real-time 3D. It is **one continuous camera move, filmed or generated, drawn frame by frame on a canvas as the reader scrolls.** Live WebGL is kept only for graphics (a globe, a chart), never for anything that must look real.

Proven on: `~/Desktop/halden` (live: halden-opal.vercel.app, Thomas loved it), `~/Desktop/tom-dev` home showcase, `~/Desktop/cinder`.

## The rules learned the hard way

1. **Footage for realism, WebGL for graphics.** A code-built jet (Blender script, livery, cutaway) and a cel-shaded three.js burger were both rejected ("looks cheap", "made in the 90s on Paint"). Next to photoreal footage, procedural 3D always loses. Never mix them in one view.
2. **One continuous shot.** Chain every clip from the last frame of the previous one. Separate stock clips that cut between shots lose the whole effect.
3. **1080p minimum.** Gemini Omni defaults to 720p, which looks soft full screen. Always ask for `"resolution": "1080p"`.
4. **Never scrub an `<video>`** by setting `currentTime`. It stutters. Cut the clips to JPEG/WebP frames and draw them on a canvas.
5. **Full-bleed, type over the film.** Boxing the footage in rounded cards on a pale ground, with the same caption block repeated per section, was rejected as "no personality, no web design". Give the brand a committed palette (real colour fields, not one small accent), a type moment and one signature element, and vary the composition section to section.
6. **Look at it before handing it over.** Screenshot every width (390, 768, 1440) scrolled top to bottom with Playwright against Thomas's running dev server, and judge it. A design brief executed blind shipped a template.

## Pipeline

### 1. Write the shot list

One camera move broken into 4 to 6 clips of 6 to 12 s. Each later clip begins `Use the image as the exact first frame.` then describes the continuation. Repeat the subject description verbatim in every prompt (the aircraft, the burger) so it stays consistent. End every prompt with a shared STYLE line (photoreal, large-sensor cinema camera, one continuous stabilised shot, no cuts, no text, no logos).

Edit `CLIPS` in [scripts/chain.py](scripts/chain.py) (it still holds Halden's prompts as a worked example).

### 2. Generate (Gemini Omni)

```bash
export GEMINI_API_KEY="$(awk -F= '/^[[:space:]]*GEMINI_API_KEY=/{v=$2; gsub(/^[[:space:]"'"'"']+|[[:space:]"'"'"'\r]+$/,"",v); print v; exit}' ~/Desktop/tom-dev/.env.local)"
python3 tools/video/chain.py               # all clips, in order
python3 tools/video/chain.py c4-bite       # redo one clip
python3 tools/video/chain.py --portrait    # 9:16 cut into public/seq-portrait
```

- Key: `~/Desktop/tom-dev/.env.local`, read with the awk above (BSD sed `\s` breaks). Never print it.
- Model `gemini-omni-1.2-flash`, **Interactions API only**: `POST https://generativelanguage.googleapis.com/v1beta/interactions` with `{"model", "input": [image part, text part], "response_format": {"type":"video","aspect_ratio":"16:9","resolution":"1080p","duration":"8s"}}`. Veo is not on this key.
- Last frame: `ffmpeg -sseof -0.1 -i clip.mp4 -frames:v 1 -q:v 2 clip-last.jpg`.
- **HTTP 429**: rate limit, the script waits 75 s and retries. **HTTP 402**: the account is out of credit; tell Thomas, do not retry.
- **Cost**: billed per generated second, roughly €7 for Halden's 56 s. Keep the masters in `tools/video/raw/` (committed) so nothing is ever generated twice. Redoing a clip changes every clip chained after it, so fix late clips first. Shorter clips (about 6 s) cut the bill.
- Stills (posters, menu photos): [scripts/stills.py](scripts/stills.py), `gemini-3-pro-image` with `imageSize: "2K"`.

### 3. Cut to frames

chain.py does it: 15 fps, 1600 px wide (900 for portrait), `public/seq/<clip>/0001.jpg` + `public/seq/manifest.json` (`{"clip": {"frames": N, "fps": 15}}`). Guard against an empty manifest (a 402 run once wrote `{}` and the page accepted it).

### No credit? Free stand-in

[scripts/stock.sh](scripts/stock.sh) pulls Mixkit clips (Mixkit Free License: commercial use, no credit needed) by id, trims them, applies **one shared grade** (contrast, warm balance, vignette, grain) so they read as one film, and writes the same sequences + manifest. Pick clips that share a ground (all dark, or all daylight); mixed grounds look like a slideshow. Mixkit listing pages: `https://mixkit.co/free-stock-video/<term>/`, files at `https://assets.mixkit.co/videos/<id>/<id>-1080.mp4` (fall back to `-720`). Say plainly it will cut between shots, not flow. Use `ffmpeg -nostdin` inside `while read` loops or ffmpeg eats the list.

Free AI video (Hugging Face demos, trial credits, local models on Thomas's M3 16 GB) is not good enough: 480 to 720p, watermarks, or hours per clip.

## Engine

Two variants in `references/`:

| File | When |
|---|---|
| [frame-sequence-crossfade.ts](references/frame-sequence-crossfade.ts) | Continuous footage (frames 1/15 s apart). Blends neighbouring frames so 15 fps reads smooth. Has the `frame` fit mode for tall screens. |
| [frame-sequence-nearest.ts](references/frame-sequence-nearest.ts) | Sparse snapshots (a screen recording sampled far apart). Shows the nearest whole frame; cross-fading these makes a double exposure. |

Both: the playhead eases toward the scroll target every rAF (`current += delta * 0.14`), frames load coarse to fine (every 16th, then 8th, ...) so the whole timeline is scrubbable within seconds, and a frame arriving near the playhead forces a repaint (otherwise the first frame stays black). Start loading two screens before the section (`start: "top 300%"`, `once: true`).

Scrub wiring: [film-scrub.ts](references/film-scrub.ts) (one tall section, `start: top top`, `end: bottom bottom`, beats switched by progress ranges) and [pinned-showcase-scrub.ts](references/pinned-showcase-scrub.ts) (pin a row on wide screens, only the stage on narrow ones, via `gsap.matchMedia`).

- **One ScrollTrigger owns each element.** Several scrubbed timelines on the same node fight and jitter.
- Write page-wide state (theme, sky) only while `self.isActive`, or sections race each other.

## Pinning traps

- `overflow-x: hidden` on both `<html>` and `<body>` makes `<body>` the scroller and kills `position: sticky`. Use a GSAP pin.
- `will-change: transform` (or any transform) on an ancestor such as `<main>` becomes the containing block for `position: fixed`, so GSAP pins land thousands of px off and shake. Set `will-change` only during page transitions and clear it after (tom-dev `PageShell`).
- `pinType: "transform"` jitters; use the normal fixed pin. Verify by measuring the pinned element's `getBoundingClientRect().top` across scroll: it must not move.

## Phones and tall screens

16:9 footage cropped to cover a 9:16 screen keeps a third of the width and the subject vanishes. Options in order:
1. A real 9:16 cut (`chain.py --portrait`, with per-clip framing notes so the subject fits).
2. Meanwhile, `frame` fit: draw the whole frame across the width and fill above/below with a blurred copy (shrink to 32 px wide, scale back up).

## Done means

- Screenshots at 390 / 768 / 1440, top to bottom, looked at, no horizontal overflow.
- Scroll fast and slow: no stutter, no black first frame, no double exposure, pins steady.
- Reduced motion: show a poster frame per section, no scrub.
- Typecheck + lint clean. Never start or kill the dev server; Thomas runs it.
- Footer credits the source honestly (AI-generated with Gemini, or Mixkit) and, for concept work, "Concept project by Thomas Augot. <Brand> is fictional."
