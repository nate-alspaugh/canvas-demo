import type { AskInput, ReportChunk, ResearchClient } from "./client"

interface Scenario {
  chunks: string[]
}

function splitForStreaming(text: string): string[] {
  const words = text.split(/(\s+)/)
  const chunks: string[] = []
  let buffer = ""
  for (const w of words) {
    buffer += w
    if (buffer.length > 18 && !/\s$/.test(buffer)) continue
    if (buffer.trim().length >= 12 || /[.!?]$/.test(buffer.trim())) {
      chunks.push(buffer)
      buffer = ""
    }
  }
  if (buffer) chunks.push(buffer)
  return chunks
}

const SINGLE_COMPANY_RISK = (sym: string) => `**${sym} — What's the risk?**

Three risks stand out:

1. **Concentration.** Earnings are heavily dependent on a narrow product line. A softer-than-expected refresh cycle flows straight through to the top line.

2. **Regulatory exposure.** Antitrust posture in the EU and US continues to escalate; any adverse ruling could force structural remedies that change the unit economics of high-margin services.

3. **Competitive pressure.** New entrants with access to cheaper capital and aggressive pricing are eroding moats that felt permanent five years ago.

Near-term catalysts to watch: the next earnings print, any signal from the services segment on pricing power, and leadership commentary on the AI roadmap.`

const TWO_COMPANY_COMPARE = (a: string, b: string) => `**Comparing ${a} and ${b}**

These two trade at very different stages of their growth arc. ${a} is the more mature platform — predictable cash flows, dividend on the books, and a premium multiple on durability. ${b} is still in the steep part of its adoption curve, with gross margins that look more like software than hardware.

**Where they converge:** both are now treated as AI infrastructure plays, and both benefit from the same capex cycle among hyperscalers. A spending pullback hits them in the same quarter, even if the underlying businesses look nothing alike.

**Where they diverge:** ${a} has optionality across a portfolio; ${b} is leveraged to a single wave. That makes ${b} the higher-beta expression of the same thesis — faster on the way up, rougher on the way down.

**Signal to watch:** the next hyperscaler capex guide. If spending holds, ${b} re-rates first. If it softens, ${a}'s diversification starts to look like the smarter ownership.`

const THREE_PLUS_COMMON_THREADS = (syms: string[]) => `**Common threads across ${syms.join(", ")}**

Three patterns worth naming:

1. **Shared capex dependency.** All of these names are downstream of the same infrastructure spend. Their earnings co-move more than their sector labels suggest.

2. **Narrative concentration.** Each is currently explained by the market through the same AI lens. That's efficient when the narrative holds and brittle when it breaks — correlations in this basket are higher than historical norms.

3. **Diverging margin structure.** Despite the shared story, unit economics differ meaningfully. Look at gross margin trajectory, not just revenue growth, to separate the durable winners from the ones riding beta.`

const GENERIC_REPORT = `Quick read on what you're looking at.

The structural setup looks supportive in the near term — demand signals are intact, and the macro backdrop has stopped being the dominant input. Attention is rotating back to company-specific fundamentals.

Two things to watch:
- Margin trajectory over the next two quarters (revenue growth is priced in; margin is not).
- Leadership commentary on capital allocation. The bar for buybacks vs. reinvestment has shifted meaningfully.

The interesting question isn't whether the trend continues — it's how the market re-rates when the comparison base normalizes.`

function pickScenario(input: AskInput): Scenario {
  const syms = input.selectionSymbols
  let text: string
  if (syms.length === 1) text = SINGLE_COMPANY_RISK(syms[0])
  else if (syms.length === 2) text = TWO_COMPANY_COMPARE(syms[0], syms[1])
  else if (syms.length >= 3) text = THREE_PLUS_COMMON_THREADS(syms)
  else text = GENERIC_REPORT
  return { chunks: splitForStreaming(text) }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export const cannedClient: ResearchClient = {
  async *askQuestion(input: AskInput): AsyncIterable<ReportChunk> {
    const scenario = pickScenario(input)
    await sleep(250)
    for (const chunk of scenario.chunks) {
      yield { type: "text", content: chunk }
      await sleep(40 + Math.random() * 80)
    }
    yield { type: "done" }
  },
}
