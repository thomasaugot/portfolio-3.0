"use client"
import { useState, useRef, useCallback, useEffect } from "react"
import { appConfig } from "@/config/app.config"

export type Phase = "qualify" | "qa" | "contact" | "done"

export interface Msg {
  role:  "bot" | "user"
  text:  string
  type?: "typing" | "summary"
  rows?: Array<{ label: string; value: string }>
}

interface QualifyData {
  stage:    string
  goal:     string
  scope:    string
  selling:  string
  design:   string
  timeline: string
  budget:   string
  context:  string
}

const QUALIFY_LABELS: Record<string, Record<keyof QualifyData, string>> = {
  en: { stage: "Stage", goal: "Goal", scope: "Scope", selling: "Sells", design: "Design", timeline: "Timeline", budget: "Budget", context: "Context" },
  fr: { stage: "Étape", goal: "Objectif", scope: "Ampleur", selling: "Vend", design: "Design", timeline: "Délai", budget: "Budget", context: "Contexte" },
  es: { stage: "Etapa", goal: "Objetivo", scope: "Alcance", selling: "Vende", design: "Diseño", timeline: "Plazo", budget: "Presupuesto", context: "Contexto" },
}

// Free-question chips shown once qualification is done.
export const QA_CHIPS: Record<string, string[]> = {
  en: ["How do you work?", "How much does a website cost?", "Do you do design?", "Can you work with AI?", "Ready to connect"],
  fr: ["Comment travaillez-vous ?", "Combien coûte un site web ?", "Faites-vous du design ?", "Travaillez-vous avec l'IA ?", "Prêt à me contacter"],
  es: ["¿Cómo trabajas?", "¿Cuánto cuesta una web?", "¿Haces diseño?", "¿Trabajas con IA?", "Listo para conectar"],
}

const SKIP_WORDS = ["Skip", "Passer", "Saltar"]
const SKIP_PAYLOAD = "I'd rather skip that one."

const CORE_FIELDS: Array<keyof QualifyData> = ["stage", "goal", "timeline", "budget", "context"]
const CORE_TOPIC: Record<keyof QualifyData, string> = {
  stage: "how far along the project is", goal: "what I'm building", scope: "the scope",
  selling: "what I sell", design: "design status", timeline: "my timeline and deadline",
  budget: "my rough budget", context: "who I am (startup, agency, solo founder, company)",
}
const MAX_NUDGES = 0

// The AI appends quick-reply options as `[[chips: A | B | C]]` on the last line.
// Pull them out and return both the parsed chips and the cleaned text.
function parseChips(text: string): { text: string; chips: string[] } {
  const m = text.match(/\[\[\s*chips\s*:([^\]]*)\]\]/i)
  if (!m) return { text: text.trim(), chips: [] }
  const chips = m[1].split("|").map(s => s.trim()).filter(Boolean)
  const clean = text.replace(m[0], "").trim()
  return { text: clean, chips }
}

// Find the AI's `{"event": ...}` block wherever it is (tolerates spaces and ``` fences).
function findEvent(text: string): { jsonBlock: string; ev: { event: string; data?: Record<string, string> } } | null {
  const unfenced = text.replace(/```(?:json)?/gi, "")
  const m = unfenced.match(/\{\s*"event"\s*:/)
  if (!m || m.index === undefined) return null
  const jsonBlock = extractJson(unfenced, m.index)
  if (!jsonBlock) return null
  try { return { jsonBlock, ev: JSON.parse(jsonBlock) } } catch { return null }
}

// Core topics the AI must have covered before we accept a "qualify_done".
const CORE_MIN_USER_TURNS = 2 // intent chip + at least one real answer
// At most this many qualification answers (after the intent chip), then straight to the contact step.
const MAX_QUALIFY_ANSWERS = 3
// An explicit "send it" from the visitor goes straight to the contact step.
const SEND_INTENT = /^\s*(?:(?:oui|s[ií]|yes|ok|vale|d'accord|claro)[\s,.!-]*)?(?:send(?:\s+it)?(?:\s+(?:now|over|please))?|go\s+ahead|envoie(?:-le|z-le)?|envoyer|envoyez|env[ií]a(?:lo|r)?|m[aá]ndalo|mand[aá]|adelante)\b/i

function extractJson(text: string, start: number): string | null {
  let depth = 0
  for (let i = start; i < text.length; i++) {
    if (text[i] === "{") depth++
    else if (text[i] === "}") { depth--; if (depth === 0) return text.slice(start, i + 1) }
  }
  return null
}

// Bot-initiated, open-ended opening shown locally with no API call (so the chat
// never errors on open and Turnstile has time to get a token). It does NOT assume
// the visitor has a project — they might just have a question.
const GREETINGS: Record<string, string> = {
  en: "Hi, I'm Tom's assistant. How can I help?",
  fr: "Bonjour, je suis l'assistant de Tom. Comment puis-je aider ?",
  es: "Hola, soy el asistente de Tom. ¿En qué puedo ayudarte?",
}

const FIRST_CHIPS: Record<string, string[]> = {
  en: ["I have a project", "Just a question", "Something else"],
  fr: ["J'ai un projet", "Juste une question", "Autre chose"],
  es: ["Tengo un proyecto", "Solo una pregunta", "Otra cosa"],
}

const ERROR_MSGS: Record<string, string> = {
  en: "Something went wrong. Try again or write me directly.",
  fr: "Une erreur s'est produite. Réessayez ou écrivez-moi directement.",
  es: "Algo salió mal. Inténtalo de nuevo o escríbeme directamente.",
}

const RATE_LIMIT_MSGS: Record<string, string> = {
  en: "The assistant has hit its usage limit for today. Write me directly at ",
  fr: "L'assistant a atteint sa limite d'utilisation aujourd'hui. Écrivez-moi directement à ",
  es: "El asistente ha alcanzado su límite de uso por hoy. Escríbeme directamente a ",
}

const SEND_ERROR_MSGS: Record<string, string> = {
  en: "There was a problem sending. Write me directly at ",
  fr: "Problème lors de l'envoi. Écrivez-moi directement à ",
  es: "Hubo un problema al enviar. Escríbeme directamente a ",
}

const SENT_MSGS: Record<string, string> = {
  en: "Sent. Tom will get back to you soon, ",
  fr: "Envoyé. Tom vous recontacte bientôt, ",
  es: "Enviado. Tom se pondrá en contacto contigo pronto, ",
}

const CONTACT_PROMPTS: Record<string, string> = {
  en: "Perfect. Leave your name and the best way to reach you (email or phone) and Tom will get back to you within a day.",
  fr: "Parfait. Laissez votre nom et votre contact (email ou téléphone) et Tom vous répond dans la journée.",
  es: "Perfecto. Déjame tu nombre y cómo contactarte (email o teléfono) y Tom te responde en un día.",
}

const FOLLOWUP_MSGS: Record<string, string> = {
  en: "Got it. Any questions about how Tom works or his stack? When you're ready, hit the button and he'll reach out.",
  fr: "Très bien. Des questions sur la façon de travailler de Tom ou sa stack ? Quand vous êtes prêt, cliquez sur le bouton.",
  es: "Entendido. ¿Tienes preguntas sobre cómo trabaja Tom o su stack? Cuando estés listo, pulsa el botón.",
}

const PROG_LABELS: Record<string, [string, string, string, string, string, string]> = {
  en: ["Free questions", "Contact info", "Done", "Tom's assistant", "Project brief", "Chat"],
  fr: ["Questions libres", "Coordonnées", "Terminé", "Assistant de Tom", "Brief projet", "Discussion"],
  es: ["Preguntas libres", "Datos de contacto", "Listo", "Asistente de Tom", "Brief del proyecto", "Chat"],
}

export function useChatConversation(locale = "en") {
  const lang = ["en", "fr", "es"].includes(locale) ? locale : "en"
  const [msgs,          setMsgs]          = useState<Msg[]>([])
  const [phase,         setPhase]         = useState<Phase>("qualify")
  const [aiChips,       setAiChips]       = useState<string[]>([])
  const [loading,       setLoading]       = useState(false)
  const [started,       setStarted]       = useState(false)
  const [input,         setInput]         = useState("")
  const [qualify,       setQualify]       = useState<QualifyData | null>(null)
  const [cName,         setCName]         = useState("")
  const [cContact,      setCContact]      = useState("")
  const [sending,       setSending]       = useState(false)
  const [sent,          setSent]          = useState(false)
  const [qualifying,    setQualifying]    = useState(false)

  const historyRef      = useRef<Array<{ role: "user" | "assistant"; content: string }>>([])
  const honeypotRef     = useRef("")
  const turnstileTokenRef = useRef<string | null>(null)
  const nudgesRef         = useRef(0) // how many times we've asked the model to keep qualifying

  // ── Abandoned-chat capture ──
  // If the visitor has a meaningful conversation but leaves without giving contact
  // details, send the transcript once (informational only) so Tom can see what
  // people are asking about even when they don't fill in the contact form.
  const sentRef          = useRef(false)
  const qualifyRef       = useRef<QualifyData | null>(null)
  const abandonedSentRef = useRef(false)

  const flushAbandoned = useCallback(() => {
    if (abandonedSentRef.current || sentRef.current) return
    // "Meaningful" = at least 2 real user replies (skips drive-by opens).
    const userTurns = historyRef.current.filter(m => m.role === "user").length
    if (userTurns < 2) return
    abandonedSentRef.current = true

    const greetingValues = Object.values(GREETINGS)
    const conversation = historyRef.current
      .filter(m => !greetingValues.includes(m.content))
      .map(m => ({ role: m.role === "user" ? "Visitor" : "Tom's assistant", text: m.content }))
    const q = qualifyRef.current
    const payload = JSON.stringify({
      incomplete: true,
      stage:    q?.stage    ?? "—",
      goal:     q?.goal     ?? "—",
      scope:    q?.scope    ?? "—",
      selling:  q?.selling  ?? "—",
      design:   q?.design   ?? "—",
      timeline: q?.timeline ?? "—",
      budget:   q?.budget   ?? "—",
      context:  q?.context  ?? "—",
      conversation,
    })
    // sendBeacon survives page unload; fall back to keepalive fetch otherwise.
    if (typeof navigator !== "undefined" && navigator.sendBeacon) {
      navigator.sendBeacon("/api/contact", new Blob([payload], { type: "application/json" }))
    } else {
      fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: payload, keepalive: true }).catch(() => {})
    }
  }, [])

  useEffect(() => {
    const onHide = () => { if (document.visibilityState === "hidden") flushAbandoned() }
    window.addEventListener("pagehide", flushAbandoned)
    document.addEventListener("visibilitychange", onHide)
    return () => {
      window.removeEventListener("pagehide", flushAbandoned)
      document.removeEventListener("visibilitychange", onHide)
      flushAbandoned()
    }
  }, [flushAbandoned])

  // Keep refs in sync so the unload handler reads current values without stale closures.
  useEffect(() => { sentRef.current = sent }, [sent])
  useEffect(() => { qualifyRef.current = qualify }, [qualify])

  const enterContact = useCallback((botText?: string) => {
    const msg = botText || CONTACT_PROMPTS[lang]
    historyRef.current = [...historyRef.current, { role: "assistant", content: msg }]
    setMsgs(m => [...m.filter(x => x.type !== "typing"), { role: "bot", text: msg }])
    setAiChips([])
    setPhase("contact")
  }, [lang])

  const send = useCallback(async (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || loading) return

    if (["Ready to connect", "Prêt à me contacter", "Listo para conectar"].includes(trimmed) && phase === "qa") { enterContact(); return }

    // An explicit "send it" goes straight to the contact step, no further question.
    if ((phase === "qualify" || phase === "qa") && SEND_INTENT.test(trimmed) && trimmed.length <= 40) {
      setInput("")
      historyRef.current = [...historyRef.current, { role: "user", content: trimmed }]
      setMsgs(m => [...m, { role: "user", text: trimmed }])
      enterContact()
      return
    }

    // "Skip" is sent to the AI as a real signal so it moves to the next question or wraps up.
    const isSkip = SKIP_WORDS.includes(trimmed)
    const payload = isSkip ? SKIP_PAYLOAD : trimmed

    setInput("")
    setAiChips([])

    historyRef.current = [...historyRef.current, { role: "user", content: payload }]
    setMsgs(m => [...m, { role: "user", text: trimmed }])
    setLoading(true)
    setMsgs(m => [...m, { role: "bot", type: "typing", text: "" }])

    // Cap on qualification: after the third answer, skip to the contact step instead of asking more.
    if (phase === "qualify" && qualifying) {
      const answers = historyRef.current.filter(m => m.role === "user").length - 1 // minus the intent chip
      if (answers >= MAX_QUALIFY_ANSWERS) {
        setMsgs(m => m.filter(x => x.type !== "typing"))
        setLoading(false)
        enterContact()
        return
      }
    }

    // Honeypot: bots fill hidden fields, humans don't. Drop the turn quietly.
    if (honeypotRef.current) {
      setMsgs(m => m.filter(x => x.type !== "typing"))
      setLoading(false)
      return
    }

    let accumulated = ""
    try {
      const res = await fetch("/api/chat/qualify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: historyRef.current,
          _hp: honeypotRef.current,
          _ts: turnstileTokenRef.current,
        }),
      })
      if (res.status === 429) {
        setMsgs(m => [...m.filter(x => x.type !== "typing"), { role: "bot", text: RATE_LIMIT_MSGS[lang] + appConfig.email }])
        setLoading(false)
        return
      }
      if (!res.ok || !res.body) throw new Error("stream error")

      const reader  = res.body.getReader()
      const decoder = new TextDecoder()
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        accumulated += decoder.decode(value)
      }

      const found = findEvent(accumulated)
      const cleanText = found
        ? accumulated.replace(/```(?:json)?/gi, "").replace(found.jsonBlock, "").trim()
        : accumulated.trim()
      const ev = found?.ev ?? null

      // Guard against a premature "qualify_done": the model sometimes emits the JSON after the
      // first rich answer, or mixes it with a follow-up question. Accept it only when the visitor
      // has actually answered enough, and the reply is the JSON alone (no question attached).
      const userTurns = historyRef.current.filter(m => m.role === "user").length
      const visible = parseChips(cleanText).text
      // Core topics the JSON left blank although the visitor never skipped anything.
      const data = (ev?.data ?? {}) as Partial<QualifyData>
      const userSkipped = historyRef.current.some(m => m.role === "user" && m.content === SKIP_PAYLOAD)
      const missingCore = ev?.event === "qualify_done" && !userSkipped
        ? CORE_FIELDS.filter(k => !data[k] || data[k] === "—")
        : []
      const premature = ev?.event === "qualify_done" && (
        userTurns < CORE_MIN_USER_TURNS ||
        /\?/.test(visible) ||
        (missingCore.length > 0 && nudgesRef.current < MAX_NUDGES)
      )

      if (ev?.event === "qualify_done" && ev.data && !premature) {
        const q = ev.data as unknown as QualifyData
        setQualify(q)
        setPhase("qa")
        const rows = (Object.keys(QUALIFY_LABELS.en) as Array<keyof QualifyData>)
          .filter(k => q[k] && q[k] !== "—")
          .map(k => ({ label: (QUALIFY_LABELS[lang] ?? QUALIFY_LABELS.en)[k], value: q[k] }))
        const summaryMsg: Msg = { role: "bot", type: "summary", text: PROG_LABELS[lang][4], rows }
        const followupText = visible || FOLLOWUP_MSGS[lang]
        const followupMsg: Msg = { role: "bot", text: followupText }
        historyRef.current = [...historyRef.current, { role: "assistant", content: followupText }]
        setMsgs(m => [...m.filter(x => x.type !== "typing"), summaryMsg, followupMsg])
        setAiChips([])
      } else if (ev?.event === "qa_done") {
        enterContact(visible)
      } else if (premature && !visible) {
        // JSON came alone but too early: keep what it learned and quietly ask the model to carry on.
        const partial = (ev?.data ?? {}) as Partial<QualifyData>
        setQualify(prev => ({ ...(prev ?? ({} as QualifyData)), ...partial }))
        nudgesRef.current += 1
        const topics = (missingCore.length ? missingCore : CORE_FIELDS).map(k => CORE_TOPIC[k]).join(", ")
        const nudge = `Please continue the qualification: you still need to ask me about ${topics}. One question at a time, with chips. Do not send the JSON until those are answered.`
        historyRef.current = [...historyRef.current, { role: "user", content: nudge }]
        const res2 = await fetch("/api/chat/qualify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: historyRef.current, _hp: honeypotRef.current, _ts: turnstileTokenRef.current }),
        })
        if (!res2.ok || !res2.body) throw new Error("stream error")
        const reader2 = res2.body.getReader()
        let acc2 = ""
        while (true) { const { done, value } = await reader2.read(); if (done) break; acc2 += decoder.decode(value) }
        const found2 = findEvent(acc2)
        const text2 = parseChips((found2 ? acc2.replace(found2.jsonBlock, "") : acc2).replace(/```(?:json)?/gi, "").trim())
        const botText2 = text2.text || FOLLOWUP_MSGS[lang]
        historyRef.current = [...historyRef.current, { role: "assistant", content: botText2 }]
        setMsgs(m => [...m.filter(x => x.type !== "typing"), { role: "bot", text: botText2 }])
        setAiChips(text2.chips)
        setQualifying(true)
      } else {
        // Normal bot question/answer (or a premature JSON mixed with a question — the JSON is
        // dropped, the question stands). Pull any AI-suggested quick-reply chips off the last line.
        const { text: botText, chips: parsedChips } = parseChips(cleanText)
        if (premature && ev?.data) {
          const partial = ev.data as Partial<QualifyData>
          setQualify(prev => ({ ...(prev ?? ({} as QualifyData)), ...partial }))
        }
        historyRef.current = [...historyRef.current, { role: "assistant", content: botText }]
        setMsgs(m => [...m.filter(x => x.type !== "typing"), { role: "bot", text: botText }])
        if (phase === "qualify") {
          setAiChips(parsedChips)
          if (parsedChips.length > 0) setQualifying(true)
        } else setAiChips([])
      }
    } catch {
      setMsgs(m => [...m.filter(x => x.type !== "typing"), { role: "bot", text: ERROR_MSGS[lang] }])
    } finally {
      setLoading(false)
    }
  }, [loading, phase, qualifying, enterContact, lang])

  const submitContact = useCallback(async (qualify: QualifyData | null) => {
    const name    = cName.trim()
    const contact = cContact.trim()
    if (!name || !contact || sending) return
    setSending(true)
    setMsgs(m => [...m, { role: "user", text: `${name}, ${contact}` }])
    try {
      const greetingValues = Object.values(GREETINGS)
      const conversation = historyRef.current
        .filter(m => !greetingValues.includes(m.content))
        .map(m => ({ role: m.role === "user" ? "Visitor" : "Tom's assistant", text: m.content }))
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name, contact,
          stage:    qualify?.stage    ?? "—",
          goal:     qualify?.goal     ?? "—",
          scope:    qualify?.scope    ?? "—",
          selling:  qualify?.selling  ?? "—",
          design:   qualify?.design   ?? "—",
          timeline: qualify?.timeline ?? "—",
          budget:   qualify?.budget   ?? "—",
          context:  qualify?.context  ?? "—",
          conversation,
        }),
      })
      if (res.ok) {
        setSent(true)
        setPhase("done")
        setMsgs(m => [...m, { role: "bot", text: SENT_MSGS[lang] + `${name}.` }])
      } else {
        setMsgs(m => [...m, { role: "bot", text: SEND_ERROR_MSGS[lang] + appConfig.email }])
      }
    } catch {
      setMsgs(m => [...m, { role: "bot", text: SEND_ERROR_MSGS[lang] + appConfig.email }])
    } finally {
      setSending(false)
    }
  }, [cName, cContact, sending, lang])

  const startConv = useCallback(() => {
    if (started) return
    setStarted(true)
    // Seed the opening bot turn locally — no API call. The greeting is recorded
    // as an assistant message so the AI has context once the user replies.
    const greeting = GREETINGS[lang]
    historyRef.current = [{ role: "assistant", content: greeting }]
    setMsgs([{ role: "bot", text: greeting }])
    setAiChips(FIRST_CHIPS[lang] ?? FIRST_CHIPS.en)
  }, [started, lang])

  const [qaLabel, contactLabel, doneLabel, assistantLabel, qualifyLabel, chatLabel] = PROG_LABELS[lang]

  // "Project brief" only once the AI is actually qualifying (it sends chips with its questions);
  // someone who just asked a question sees a neutral label instead.
  const prog = phase === "qualify"
    ? (qualifying ? qualifyLabel : chatLabel)
    : phase === "qa"
    ? qaLabel
    : phase === "contact"
    ? contactLabel
    : doneLabel

  const skipWord = lang === "fr" ? "Passer" : lang === "es" ? "Saltar" : "Skip"
  const qaChips = QA_CHIPS[lang] ?? QA_CHIPS.en
  // Qualify chips come from the AI per question; always offer a skip alongside them.
  const isIntentStep = !msgs.some(m => m.role === "user")
  const chips = phase === "qualify"
    ? (aiChips.length > 0 ? (isIntentStep ? aiChips : [...aiChips, skipWord]) : [])
    : phase === "qa"
    ? qaChips
    : []

  return {
    msgs, phase, loading, input, setInput,
    cName, setCName, cContact, setCContact,
    sending, sent, qualify, prog, chips,
    assistantLabel,
    honeypotRef,
    turnstileTokenRef,
    send, enterContact,
    submitContact: () => submitContact(qualify),
    startConv,
  }
}
