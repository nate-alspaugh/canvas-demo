import { defineConfig, type Plugin } from "vite"
import react from "@vitejs/plugin-react-swc"
import tsconfigPaths from "vite-tsconfig-paths"
import Anthropic from "@anthropic-ai/sdk"

interface ResearchRequestBody {
  question: string
  selectionSymbols: string[]
  companyContext?: Array<{
    symbol: string
    name: string
    sector: string
    price: number
    changePct: number
    description: string
  }>
}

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

const MODEL = "claude-sonnet-4-6"
const MAX_TOKENS = 1024

function buildUserPrompt(body: ResearchRequestBody): string {
  if (!body.companyContext || body.companyContext.length === 0) return body.question
  const ctx = body.companyContext
    .map((c) => `${c.symbol} (${c.name}) — ${c.sector}. Last: $${c.price.toFixed(2)} (${c.changePct >= 0 ? "+" : ""}${c.changePct.toFixed(2)}%). ${c.description}`)
    .join("\n")
  return `Context — selected on canvas:\n${ctx}\n\nQuestion: ${body.question}`
}

function researchProxyPlugin(): Plugin {
  return {
    name: "research-proxy",
    configureServer(server) {
      server.middlewares.use("/api/research", async (req, res) => {
        // Health-style GET: tells the client whether live mode is available
        if (req.method === "GET") {
          const ok = Boolean(process.env.ANTHROPIC_API_KEY)
          res.statusCode = ok ? 200 : 503
          res.setHeader("content-type", "application/json")
          res.end(JSON.stringify({ ok }))
          return
        }
        if (req.method !== "POST") {
          res.statusCode = 405
          res.end("method not allowed")
          return
        }

        const apiKey = process.env.ANTHROPIC_API_KEY
        const writeLine = (obj: Record<string, unknown>) => {
          res.write(JSON.stringify(obj) + "\n")
        }
        res.setHeader("content-type", "application/x-ndjson")
        res.setHeader("cache-control", "no-store")

        if (!apiKey) {
          res.statusCode = 503
          writeLine({ type: "error", content: "Server has no ANTHROPIC_API_KEY configured. Set it in .env.local and restart pnpm dev." })
          writeLine({ type: "done" })
          res.end()
          return
        }

        const chunks: Buffer[] = []
        for await (const chunk of req) chunks.push(chunk as Buffer)
        let body: ResearchRequestBody
        try {
          body = JSON.parse(Buffer.concat(chunks).toString()) as ResearchRequestBody
        } catch {
          res.statusCode = 400
          writeLine({ type: "error", content: "Invalid request body" })
          writeLine({ type: "done" })
          res.end()
          return
        }

        if (!body.question || typeof body.question !== "string") {
          res.statusCode = 400
          writeLine({ type: "error", content: "Missing question" })
          writeLine({ type: "done" })
          res.end()
          return
        }

        // Light input cap to keep costs bounded even from the dev proxy
        if (body.question.length > 2000) {
          res.statusCode = 400
          writeLine({ type: "error", content: "Question too long" })
          writeLine({ type: "done" })
          res.end()
          return
        }

        const client = new Anthropic({ apiKey })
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
            messages: [{ role: "user", content: buildUserPrompt(body) }],
          })

          for await (const event of stream) {
            if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
              writeLine({ type: "text", content: event.delta.text })
            }
          }
          writeLine({ type: "done" })
        } catch (err) {
          const message = err instanceof Error ? err.message : "Unknown error"
          writeLine({ type: "error", content: `Live request failed: ${message}` })
          writeLine({ type: "done" })
        } finally {
          res.end()
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tsconfigPaths(), researchProxyPlugin()],
  resolve: {
    dedupe: ["react", "react-dom"],
  },
  server: {
    port: 5179,
    strictPort: false,
  },
})
