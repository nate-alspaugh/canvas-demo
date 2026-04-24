import { useEffect, useState } from "react"
import type { ClientMode, ResearchClient } from "./client"
import { cannedClient } from "./canned"
import { liveClient, probeLiveAvailable } from "./live"

const MODE_STORAGE_KEY = "canvas-demo-research-mode"

function readMode(): ClientMode {
  try {
    const v = localStorage.getItem(MODE_STORAGE_KEY)
    if (v === "live" || v === "canned") return v
  } catch {
    // ignore
  }
  return "canned"
}

function writeMode(mode: ClientMode): void {
  try {
    localStorage.setItem(MODE_STORAGE_KEY, mode)
  } catch {
    // ignore
  }
}

export function getClient(mode: ClientMode): ResearchClient {
  return mode === "live" ? liveClient : cannedClient
}

export function useResearchMode(): {
  mode: ClientMode
  liveAvailable: boolean
  setMode: (mode: ClientMode) => void
} {
  const [mode, setModeState] = useState<ClientMode>(readMode)
  const [liveAvailable, setLiveAvailable] = useState(false)

  useEffect(() => {
    writeMode(mode)
  }, [mode])

  // Probe the proxy once on mount; re-probe whenever switching to live.
  useEffect(() => {
    let cancelled = false
    probeLiveAvailable().then((ok) => {
      if (!cancelled) setLiveAvailable(ok)
    })
    return () => {
      cancelled = true
    }
  }, [mode])

  return {
    mode,
    liveAvailable,
    setMode: setModeState,
  }
}

export type { ClientMode, ResearchClient, ReportChunk, AskInput } from "./client"
export { cannedClient } from "./canned"
export { liveClient, probeLiveAvailable } from "./live"
