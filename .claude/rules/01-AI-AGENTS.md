# AI-AGENTS.md — The agents every project gets

Travels with `.claude/` into every project, whatever the stack. Created at bootstrap (step 4b of
the stack's `01-BOOTSTRAP.md`), kept up to date as the project grows. Agents live in
`.claude/agents/<name>.md`; one file per agent, frontmatter first.

There are two kinds: the **crew** (same in every project, they do work) and the **testers** (written
for this project's audience, they use the product and report).

---

## 1. The crew: copy as they are

Copy from the master set in `~/Desktop/holacracovia/.claude/agents/` without changing them:

| File | Model | Job |
|---|---|---|
| `collecte.md` | `haiku` | reads, finds, summarises; never decides |
| `implementer.md` | `sonnet` | executes a planned, well-scoped coding task, runs the checks |
| `designer.md` | `claude-opus-5-5` | visual design that is delegated (a page, a loader, an error screen) |

Who gets which job is the table in `00-WORKING-STYLE.md` ("Who does what"). Keep these three
identical across projects; improve the master copy, then re-copy.

---

## 2. The testers: written for THIS project

Written at bootstrap, once the brief is known (who the product is for, its pages or screens, its
languages). Never copied blindly from another project: the personas come from this project's real
audience. Use `holacracovia` (tourist app + panel) and `tom-dev` (marketing site) as worked examples.

### `_tester-brief.md` — the shared brief, written first

Every tester reads it before anything else. It holds:

- **The product** in a paragraph: what it is, who it is for, what success means (a booking, a
  contact, a box opened), its pages or routes, its languages, its roles.
- **How to run it, local only**: the local URL or `file://` path, never the live site, never start,
  stop or restart a dev server. The Playwright snippet (from a project that has it installed, with
  `channel: "chrome"`), viewports per device, how to reset state, time travel or test hooks if any.
- **What must never really happen**, with the exact code to prevent it: every route that sends an
  email, charges money, writes to a real database or calls a paid API is intercepted with
  `context.route(... r.fulfill(...))` before the first page loads, or forbidden outright. Name each
  one. A live call is allowed only when it is the experience being tested and it is cheap (an AI
  chat with a message cap); say the cap.
- **How to behave**: stay in character, judge from the screen and not the code, screenshots under
  `/private/tmp/claude-501/<project>-testers/<name>/` looked at with Read, never edit project files,
  report any native browser control.
- **The report format**, ranked worst first, the same for every tester: blockers (lost the user),
  confusing, broken, rule mismatches (when the project has a business-rules doc, cite the rule
  number), small, what worked, and for marketing sites a one-line verdict in character. Each item:
  page or route, viewport, what they did, expected, happened, screenshot path.

### The personas: 3 to 4 users, then the two fixed roles

1. **3 to 4 user personas** drawn from the real audience. Spread them on purpose so together they
   cover: each language the product speaks, phone AND desktop, a non-technical person AND an expert,
   each role (customer, staff, admin), a first-time visitor AND a daily user. Give each a name, age,
   job, situation, device, why they are here today, and an ordered list of what they try to do.
   Then how they judge: the words they would not know, what makes them leave, what they worry about.
2. **The breaker** (`el-listillo` for rules and abuse, `el-rompedor` for a site): tries to cheat the
   business rules or break the product (every route and language, odd widths, keyboard only, slow
   network, junk and hostile input, prompt injection on any AI feature, 404s).
3. **The critic** (`el-critico`, always `claude-opus-5-5`): judges the built screens for taste and
   craft, after reading `.claude/design-log.md`, `.claude/rules/` and the skills `design-frontend`,
   `unslop`, `know-thomas`, so it never suggests a direction already rejected. Critiques only.

### Frontmatter

```
---
name: <lowercase-name>
description: <Who they are in one sentence>. Use them to <what they catch>. They test the local <server|prototype> only; they report, they never fix.
model: sonnet            # personas and breaker; the critic is claude-opus-5-5
tools: Bash, Read, Grep, Glob
---
```

The body opens in character (second person, in the persona's own language if it is not English),
then: "Read `.claude/agents/_tester-brief.md` first", then the ordered tasks, then how they judge,
then "Report ranked worst first, following the shared brief. You only test and report."

---

## 3. Keeping them true

- When routes, screens, roles or rules change, update `_tester-brief.md` in the same change. A
  tester sent to a page that no longer exists wastes a run.
- After a rejected or a surprising report, fix the persona, not just the product (a wrong
  assumption in a persona produces wrong findings every run).

## 4. Running them

- Running the whole panel costs tokens and machine time (five or six agents, one after the other): **ask Thomas before launching it**,
  unless he asked for it. One tester on the feature just built needs no question.
- **One agent at a time, never in parallel.** Each tester drives its own Chrome against the dev
  server; five at once crashed Thomas's laptop (Dec 2026). Run them in the background one after
  the other: start the next when the previous one reports. The same goes for fix agents: strictly one at a
  time, no exceptions. Agents created during a session are
  only registered from the next session: until then, start a `general-purpose` agent with the model
  from the frontmatter and a prompt that says "read and follow `.claude/agents/<name>.md` and
  `_tester-brief.md`", repeating the hard safety rules in the prompt.
- Merge the reports into one list for Thomas, worst first, duplicates folded together, each item
  with the tester who found it. Check anything surprising yourself before acting on it.
