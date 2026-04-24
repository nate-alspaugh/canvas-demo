export interface ReportChunk {
  type: "text" | "done" | "error"
  content?: string
}

export interface AskInput {
  question: string
  selectionSymbols: string[]
}

export interface ResearchClient {
  askQuestion(input: AskInput): AsyncIterable<ReportChunk>
}

export type ClientMode = "canned" | "live"
