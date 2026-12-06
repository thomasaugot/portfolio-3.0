---
name: advise
description: "Thomas's advisory panel for business decisions: five advisors (the client, the devil's advocate, the accountant, the doer, the ambitious one) look at the decision from his real situation, then one verdict. When Thomas asks for advice on a business or client decision with real stakes, in any words or language: 'advise me', 'what do you advise', 'what would you do', 'should I…', 'help me decide', 'is this a good idea', 'que me aconsejas', 'qu'est-ce que tu me conseilles', ASK him first ('Want me to run the advise panel on this?') and run it only on his yes; /advise or an explicit request to run it counts as yes. Business only: pricing, proposals, accepting a client or a scope change, what to reply to a client, contract clauses, taking a job, rates. NOT for code, design, architecture, debugging, or questions with one factual answer: answer those directly. Add 'deep' for the extra cross-check round."
---

# Advise

Adapted from Karpathy's LLM Council (and the aiwithremy/tenfoldmarc Claude skill): several
independent takes, then one verdict. Rebuilt for Thomas: his context is loaded for the
advisors, they run on Sonnet, and the verdict is short.

**When Thomas asks for advice on a business decision**, in whatever words. He will not
remember a keyword, so recognise the intent: he is weighing a choice about money, a client,
a proposal, a contract or his time. Not for code, design or anything with one right answer:
there, just answer. If unsure whether it is worth five agents, it is not: answer directly
and offer the panel in one line. Typical questions: pricing a proposal, accepting a client or a
scope change, what to reply to a client, whether to take a job next to Galaga, which of two
offers, raising a rate, a contract clause.

## 1. Load the context (main conversation, 1-2 minutes, no agent)

Read only what the question needs, and pull the facts out:

- `~/.claude/CLAUDE.md` and the know-thomas skill if the project has one
  (`.claude/skills/know-thomas/SKILL.md`): who he is, how he works.
- The auto-memory of the current project (`~/.claude/projects/<project>/memory/MEMORY.md`,
  then the files it points to that matter: profile, the project, prices, client notes).
- The project's `MEMORY.md` and `docs/` when the question is about a client: proposal,
  contract, rules, timesheet (`timesheet.md`) for hours actually spent.
- Anything Thomas attached or named.

Facts that matter and are often relevant: full-time job at Galaga (~20 h/week left for
freelance), autónomo since 24/11/2026 in the Canary Islands (IGIC, IRPF, tarifa plana), the
rate in his current contract, hours already logged on the project. Take them from the files,
never from memory of this text: they change.

If a fact the decision hangs on is missing, ask ONE question before convening. Otherwise go.

## 2. Frame the question

One neutral brief, the same for every advisor:

1. The decision, in one or two sentences, with the options.
2. The facts from step 1 that bear on it (numbers, dates, what was promised, what the
   client said), each with where it came from.
3. What is at stake.

No opinion, no steering. Keep it under 400 words. Never put a client's personal data
(emails, phones, addresses) in it: names of companies and amounts are enough.

## 3. Convene the five (parallel, Sonnet)

Spawn all five in ONE message with the Agent tool, `subagent_type: "general-purpose"`,
`model: "sonnet"`. Each gets its role, the brief, and this instruction block:

```
You are {ROLE} on Thomas's advisory panel. Thomas is a freelance full-stack developer
(French, based in the Canary Islands, autónomo, also employed full time). Answer ONLY from
your angle; the other advisors cover the rest. Use only the facts in the brief. If your
answer depends on a fact that is not there, say which one instead of assuming it. Do not
read files or browse. Be direct, no hedging, no preamble. 120-220 words. Write in {LANGUAGE}.

Your angle: {ANGLE}

The question:
---
{BRIEF}
---
```

The five angles:

1. **The client.** Sit on the other side of the table: the person who pays. How does this
   read to them? Does it build or spend trust? What will they push back on, what will they
   remember? Would they say yes, and at what point would they look elsewhere?
2. **The devil's advocate.** Assume the plan has a fatal flaw and find it: scope creep,
   unpaid work, a clause that bites, a deadline that cannot hold, a client who will not
   pay, a precedent that costs later.
3. **The accountant.** Money and time only: real hours (compare with hours logged), the
   effective hourly rate, cash flow and when the money arrives, IGIC/IRPF and autónomo
   costs, what else those hours could earn, whether it fits next to the full-time job.
4. **The doer.** What happens on Monday morning? The concrete next steps, in order, what
   to send, what to build first, how long each takes with ~20 hours a week.
5. **The ambitious one.** The upside nobody priced: recurring revenue, maintenance, a case
   study, referrals, a reusable piece, a rate increase, a bigger second contract. What if
   this goes better than expected?

## 4. Cross-check (only when Thomas says "deep" or asks to go further)

Default: skip it. If he asks for it, send all five answers, anonymised as A-E
in random order, to ONE Sonnet agent that answers in under 200 words: the strongest
answer and why, the biggest blind spot, and what all five missed.

## 5. The verdict (main conversation, no agent)

Write it yourself in chat, in Thomas's language, short, scannable. This exact shape:

```
## Advice: {topic}

**Verdict:** {the answer in one or two sentences. Not "it depends".}

**They agree:** {2-3 bullets}
**They clash:** {1-2 bullets, both sides}
**Watch out for:** {the blind spot, if any}
**First step:** {one concrete action}
```

The verdict can side with one advisor against the others when that reasoning is the
strongest. Do not paste the five answers; Thomas can ask for "the full answers".

If the verdict leads to something sent outside (an email, a proposal, a message to a
client), draft it in chat and run it through the clean-ai-marks rules before handing it
over, like any outbound text.

## Never

- Never run for code, design or technical decisions, or for a casual question with no stakes.
- Never invent a fact, a price, a client reaction or a date. Missing means "missing".
- Never save a transcript or report file unless Thomas asks.
