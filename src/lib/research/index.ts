import { useEffect, useState } from "react"
import type { ClientMode, ResearchClient } from "./client"
import { cannedClient } from "./canned"
import { liveClient, isLiveAvailable } from "./live"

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
  if (mode === "live") {
    if (!isLiveAvailable()) return cannedClient
    return liveClient
  }
  return cannedClient
}

export function useResearchMode(): {
  mode: ClientMode
  liveAvailable: boolean
  setMode: (mode: ClientMode) => void
  setApiKey: (key: string) => void
  clearApiKey: () => void
} {
  const [mode, setModeState] = useState<ClientMode>(readMode)
  const [, forceTick] = useState(0)

  useEffect(() => {
    writeMode(mode)
  }, [mode])

  const setMode = (next: ClientMode) => {
    setModeState(next)
  }

  const setApiKey = (key: string) => {
    try {
      if (key.trim()) {
        localStorage.setItem("anthropic_api_key", key.trim())
      } else {
        localStorage.removeItem("anthropic_api_key")
      }
    } catch {
      // ignore
    }
    forceTick((v) => v + 1)
  }

  const clearApiKey = () => {
    try {
      localStorage.removeItem("anthropic_api_key")
    } catch {
      // ignore
    }
    forceTick((v) => v + 1)
  }

  return {
    mode,
    liveAvailable: isLiveAvailable(),
    setMode,
    setApiKey,
    clearApiKey,
  }
}

export type { ClientMode, ResearchClient, ReportChunk, AskInput } from "./client"
export { cannedClient } from "./canned"
export { liveClient, isLiveAvailable } from "./live"
