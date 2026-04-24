import { getCompany } from "../companies"
import type { AskInput, ReportChunk, ResearchClient } from "./client"

const ENDPOINT = "/api/research"

interface ProxyChunk {
  type: "text" | "done" | "error"
  content?: string
}

function buildCompanyContext(symbols: string[]) {
  return symbols
    .map((sym) => {
      const c = getCompany(sym)
      if (!c) return null
      return {
        symbol: c.symbol,
        name: c.name,
        sector: c.sector,
        price: c.price,
        changePct: c.changePct,
        description: c.description,
      }
    })
    .filter((c): c is NonNullable<typeof c> => c !== null)
}

export async function probeLiveAvailable(): Promise<boolean> {
  try {
    const res = await fetch(ENDPOINT, { method: "GET" })
    return res.ok
  } catch {
    return false
  }
}

export const liveClient: ResearchClient = {
  async *askQuestion(input: AskInput): AsyncIterable<ReportChunk> {
    let response: Response
    try {
      response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          question: input.question,
          selectionSymbols: input.selectionSymbols,
          companyContext: buildCompanyContext(input.selectionSymbols),
        }),
      })
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error"
      yield { type: "error", content: `Network error: ${message}` }
      yield { type: "done" }
      return
    }

    if (!response.body) {
      yield { type: "error", content: "No response body from server" }
      yield { type: "done" }
      return
    }

    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ""

    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })

      let newlineIndex: number
      while ((newlineIndex = buffer.indexOf("\n")) !== -1) {
        const line = buffer.slice(0, newlineIndex).trim()
        buffer = buffer.slice(newlineIndex + 1)
        if (!line) continue
        try {
          const chunk = JSON.parse(line) as ProxyChunk
          if (chunk.type === "text" && chunk.content) {
            yield { type: "text", content: chunk.content }
          } else if (chunk.type === "error" && chunk.content) {
            yield { type: "error", content: chunk.content }
          } else if (chunk.type === "done") {
            yield { type: "done" }
          }
        } catch {
          // ignore malformed lines
        }
      }
    }
  },
}
