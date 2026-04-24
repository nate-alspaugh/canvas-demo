import Anthropic from "@anthropic-ai/sdk"
import { getCompany } from "../companies"
import type { AskInput, ReportChunk, ResearchClient } from "./client"

const MODEL = "claude-sonnet-4-6"
const MAX_TOKENS = 1024

const SYSTEM_PROMPT = `You are a sharp buy-side research analyst writing concise, high-signal notes on public companies.

Style rules:
- Start with the headline finding in bold. No preamble.
- Use markdown. Prefer numbered lists for enumeration (3 items is the sweet spot).
- Be specific: name the mechanism, the catalyst, the metric to watch.
- No hedging language ("might," "could potentially," "various factors"). If something is conditional, state the condition.
- No disclaimer boilerplate. No "consult a financial advisor."
- Under 300 words unless the question genuinely requires more.
- End with a single "Signal to watch:" line when relevant.

You are writing for a reader who already knows the basics. Skip the 101.`

function buildUserPrompt(input: AskInput): string {
  const { question, selectionSymbols } = input

  if (selectionSymbols.length === 0) {
    return question
  }

  const companyContext = selectionSymbols
    .map((sym) => {
      const c = getCompany(sym)
      if (!c) return `${sym}`
      return `${sym} (${c.name}) — ${c.sector}. Last: $${c.price.toFixed(2)} (${c.changePct >= 0 ? "+" : ""}${c.changePct.toFixed(2)}%). ${c.description}`
    })
    .join("\n")

  return `Context — selected on canvas:
${companyContext}

Question: ${question}`
}

function getApiKey(): string | null {
  const fromEnv = import.meta.env.VITE_ANTHROPIC_API_KEY as string | undefined
  if (fromEnv) return fromEnv
  const fromLocal = typeof localStorage !== "undefined" ? localStorage.getItem("anthropic_api_key") : null
  return fromLocal
}

export function isLiveAvailable(): boolean {
  return Boolean(getApiKey())
}

let cachedClient: Anthropic | null = null
function getClient(): Anthropic | null {
  const key = getApiKey()
  if (!key) return null
  if (!cachedClient || (cachedClient as unknown as { apiKey: string }).apiKey !== key) {
    cachedClient = new Anthropic({
      apiKey: key,
      dangerouslyAllowBrowser: true,
    })
  }
  return cachedClient
}

export const liveClient: ResearchClient = {
  async *askQuestion(input: AskInput): AsyncIterable<ReportChunk> {
    const client = getClient()
    if (!client) {
      yield { type: "error", content: "No API key configured. Set VITE_ANTHROPIC_API_KEY in .env.local or paste one via the key button." }
      yield { type: "done" }
      return
    }

    const userPrompt = buildUserPrompt(input)

    try {
      const stream = client.messages.stream({
        model: MODEL,
        max_tokens: MAX_TOKENS,
        system: [
          {
            type: "text",
            text: SYSTEM_PROMPT,
            cache_control: { type: "ephemeral" },
          },
        ],
        messages: [{ role: "user", content: userPrompt }],
      })

      for await (const event of stream) {
        if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
          yield { type: "text", content: event.delta.text }
        }
      }
      yield { type: "done" }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error"
      yield { type: "error", content: `Live request failed: ${message}` }
      yield { type: "done" }
    }
  },
}
