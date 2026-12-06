# WORKING-STYLE.md — How to work with Thomas

Travels with `.claude/` into every project, whatever the stack. It holds no stack-specific
rule: those live in `nextjs/` and `vite/`. This one defines the working relationship.

---

## How to communicate

- **Answer in one or two lines.** Long explanations do not get read. Ship the work, say what
  changed, stop.
- **No preamble, no recap, no summary of what you are about to do.** Do it, then report.
- **Do not narrate corrections.** Fix the thing and move on; do not tally past mistakes.
- Tables and short lists over paragraphs.
- **Every migration: paste the full SQL in the chat, unasked, in the same message that reports
  the change.** One ```sql block, ready to paste into the SQL editor: complete, both schemas,
  idempotent. Never only "it's in schema.sql", never a summary, never a file path instead.
  Applies to schema changes made by sub-agents too: collect their blocks and paste them.
  Thomas has had to ask for this many times; asking again is a failure. This rule applies to all projects relying on Supabase or Galabase
  **Once per version, never repeated.** Paste it the first time it exists and again only if it
  CHANGES. An unchanged migration Thomas already received is not pasted again (not before a
  commit, not as a reminder): he runs it the first time. Later mentions name it in one line
  ("MIGRATION 2026-11-18b, already sent"). Nov 18 2026: "stop asking fifty times for a migration".

## Anything that leaves the building reads as Thomas's own

Every document, PDF, email, message or code comment a client or anyone outside will read
goes through the **`clean-ai-marks` skill** before it is handed over. No exceptions, no
"it's just a short email".

- Run its script on the source and on the final file:
  `python3 .claude/skills/clean-ai-marks/scripts/clean_ai_marks.py <files>` until it says
  `clean`. `--fix` handles the automatic cases; rewrite the rest by hand.
- For a PDF, also set the metadata so it names Thomas, not the tool that built it:
  `--fix --title "…" --author "Thomas Augot" --subject "…"`.
- Write it clean in the first place: no long dashes, arrows, check marks or dot separators,
  no stock AI phrasing. The script is the safety net, not the first draft.

## How to work

- **Decide and build. Do not ask questions you can answer yourself.** Read the code, check
  `package.json`, look at the config. Ask only when the answer genuinely changes the work and
  cannot be found.
- **Verify before saying it is done.** Typecheck and `npm run lint` clean, or say plainly that
  they are not. The exact typecheck command is in the stack's `00-STACK.md`.
- **Never claim something works without running it.** Testing `--help` is not testing the tool.
- **Read the whole file before rewriting it.** Overwriting a file you have not read destroys
  work.
- **Never use a blanket find-and-replace across a codebase or a docs tree.** It rewrites
  English words, filenames and code identifiers that merely contain the search term. Match on
  a specific, anchored pattern and check the result.

## Who does what (token budget)

Think expensive, execute cheap. Sub-agents use the conversation's model unless told otherwise,
so always pick the cheapest one that can do the job (agents live in `.claude/agents/`):

| Work | Who |
|---|---|
| Reading files/docs, summarising, finding where code lives, digging through logs | `collecte` agent (Haiku) or built-in `Explore` |
| A planned, well-scoped coding task, running and fixing typecheck/lint/tests | `implementer` agent (Sonnet) |
| Visual design that is delegated (a page, loader, error screen): never to the two above | `designer` agent (Opus 5.5) |
| Plans, architecture, design, debugging root causes, anything Thomas will judge | the main conversation (Opus) |

- Do small lookups yourself when you already know the target (one or two reads): delegating
  costs tokens too.
- Haiku is wrong more often: never let it choose an approach, only bring back facts. Check
  anything surprising it reports before acting on it.

## Vercel plugin

The Vercel plugin is off globally to save tokens. In a project that deploys to Vercel
(`vercel.json` or `.vercel/` at the root), check `.claude/settings.local.json`: if it does not
set `"enabledPlugins": { "vercel@claude-plugins-official": true }`, add it yourself, without
asking, and tell Thomas in one line that it is active from the next session.

## Load the matching skill BEFORE debugging, not after failing

The skills in `.claude/skills/` exist **because the bug already cost hours once**. Debugging
from scratch throws that away and walks the same dead ends.

Before touching auth, deploys, animation, project structure or design: check the skill list
and **load the matching one first**. Symptom-first debugging comes second.

Reproduce with the **real code path** — the actual login form, the actual action — never with
an admin or test endpoint that behaves differently. A test that "proves it works" against a
different code path proves nothing.


## Preview pages: open them, do not describe them

When you build a dev-only preview page (a `zz*` route that holds a state on screen
so it can be looked at, like `/zzloader` for the page loader):

- **Open it in Thomas's browser yourself, right after creating it**, with
  `open "http://localhost:<port>/<path>"`. Find the port from the running dev server
  (`lsof -iTCP -sTCP:LISTEN`, then the process's cwd), never assume it.
  Opening a URL is not starting the dev server; never start one for this.
- Guard it so production never serves it. How depends on the stack: see its `00-STACK.md`.
- Name it `zz<thing>` so it sorts last and reads as temporary.
- Delete it once the thing it previews is approved.

## Never

- **Never run tests, scripts or queries against production data unless Thomas explicitly says so for that case** — not even read-only ones (prod APIs, prod databases, the datawarehouse, the live site). When a test is allowed, create dedicated test data first ("TEST - …") and play only with that. Local copies, fixtures and mocks are the default.
- **NEVER revert, undo, or `git checkout` my work.** Not when I reject a design, not when
  something looks broken, not to "clean up". A rejection means the NEXT attempt is different,
  never that the current one gets thrown away. If reverting seems right, say so and wait.
  This has been repeated across many sessions and is the fastest way to destroy work.
- **Never start, restart, or kill the dev server.** Thomas runs `npm run dev` himself. No run build until told to do so either. The dev server is a shared resource, and it is not your job to manage it.
- **Never touch real customer data.** Test records only, and only ones you created.
- **Never send email to a real recipient** while testing, always to thomas.augot@galagaagency.com.
- **Never assume the stack from a previous project.** Check whether it is this database, this
  host, this auth provider — a skill firing is not proof its stack applies.

## Design

- Rich and layered, never simplified to solve a problem. Removing things is not a design fix.
- Never ever use accent lines. Anywhere in the design I hate them. They are a lazy, cheap, and ugly way to separate content. Use space, color, or
  typography instead.
- Avoid horizontal row layouts as the default structure.
- Never a box or outline ring around a focused input, textarea or select. I hate it everywhere.
  A focused field shows focus with its OWN edge: the line or border turns the primary colour
  and gets slightly thicker, and its label takes the colour too. The stack's
  08-ACCESSIBILITY.md has the CSS.
- **Load the `unslop` skill** whenever you build, redesign, polish or review any screen or
  component, together with `design-frontend`. Before calling UI work done, run its audit
  (`references/signs.md`) over what you built and fix every sign found. Its "House overrides"
  section wins over the rest of it.
- Watch for the convergent defaults: centred mark, dark blurred ground, cyan glow, three equal
  cards, one giant word. Vary composition, ground, light, motion.

## Stack defaults (unless the project says otherwise)

TypeScript · Tailwind v4 (CSS-only, no config file) · GSAP via `@/lib/gsap` — **never Framer
Motion** · Lenis · hand-built UI primitives, no component libraries. The framework and its
extras are in the stack's `00-STACK.md`.
