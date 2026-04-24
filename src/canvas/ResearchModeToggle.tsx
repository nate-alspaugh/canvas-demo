import { useEffect, useRef, useState } from "react"
import { Lightning, Key, Check, X } from "@phosphor-icons/react"
import type { ClientMode } from "../lib/research"

interface ResearchModeToggleProps {
  mode: ClientMode
  liveAvailable: boolean
  onModeChange: (mode: ClientMode) => void
  onSetApiKey: (key: string) => void
  onClearApiKey: () => void
}

export function ResearchModeToggle({
  mode,
  liveAvailable,
  onModeChange,
  onSetApiKey,
  onClearApiKey,
}: ResearchModeToggleProps): JSX.Element {
  const [keyOpen, setKeyOpen] = useState(false)
  const [keyDraft, setKeyDraft] = useState("")
  const keyInputRef = useRef<HTMLInputElement>(null)
  const popoverRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (keyOpen) keyInputRef.current?.focus()
  }, [keyOpen])

  useEffect(() => {
    if (!keyOpen) return
    const handler = (e: MouseEvent) => {
      if (!popoverRef.current) return
      if (!popoverRef.current.contains(e.target as Node)) setKeyOpen(false)
    }
    const t = setTimeout(() => window.addEventListener("mousedown", handler), 0)
    return () => {
      clearTimeout(t)
      window.removeEventListener("mousedown", handler)
    }
  }, [keyOpen])

  const handleToggle = () => {
    if (mode === "canned") {
      if (liveAvailable) onModeChange("live")
      else setKeyOpen(true)
    } else {
      onModeChange("canned")
    }
  }

  const isLive = mode === "live" && liveAvailable
  const liveButNoKey = mode === "live" && !liveAvailable

  return (
    <div className="absolute bottom-4 left-20 z-30 flex items-center gap-2">
      <button
        onClick={handleToggle}
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-mono transition-colors ${
          isLive
            ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/15"
            : liveButNoKey
            ? "border-amber-400/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/15"
            : "border-white/15 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/80"
        }`}
        title={
          isLive
            ? "Streaming from Claude — click to switch to canned"
            : liveButNoKey
            ? "Live mode set but no API key — click to add one"
            : "Canned scenarios — click to switch to live Claude"
        }
      >
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            isLive ? "bg-emerald-400" : liveButNoKey ? "bg-amber-400" : "bg-white/40"
          }`}
        />
        {isLive ? "live · claude" : liveButNoKey ? "live · no key" : "canned"}
      </button>
      <button
        onClick={() => setKeyOpen((v) => !v)}
        title={liveAvailable ? "Update API key" : "Set API key"}
        className={`flex items-center justify-center w-7 h-7 rounded-full border transition-colors ${
          liveAvailable
            ? "border-white/15 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/80"
            : "border-white/15 bg-white/5 text-white/40 hover:bg-white/10 hover:text-white/70"
        }`}
      >
        <Key size={12} weight="regular" />
      </button>

      {keyOpen && (
        <div
          ref={popoverRef}
          className="absolute bottom-full left-0 mb-2 rounded-xl border border-white/10 bg-[#141415]/95 backdrop-blur-xl shadow-2xl p-3 w-[340px]"
        >
          <div className="text-[10px] uppercase tracking-wider font-semibold text-white/50 mb-2">Anthropic API key</div>
          <div className="text-[11px] text-white/60 leading-relaxed mb-2.5">
            Paste a key to run live. Stored only in this browser's localStorage. Prefer setting{" "}
            <code className="font-mono text-white/80 bg-white/10 px-1 py-0.5 rounded">VITE_ANTHROPIC_API_KEY</code> in{" "}
            <code className="font-mono text-white/80 bg-white/10 px-1 py-0.5 rounded">.env.local</code> for cleaner separation.
          </div>
          <div className="flex items-center gap-2">
            <input
              ref={keyInputRef}
              type="password"
              value={keyDraft}
              onChange={(e) => setKeyDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && keyDraft.trim()) {
                  onSetApiKey(keyDraft)
                  setKeyDraft("")
                  setKeyOpen(false)
                  onModeChange("live")
                }
                if (e.key === "Escape") setKeyOpen(false)
              }}
              placeholder={liveAvailable ? "Enter to replace stored key…" : "sk-ant-…"}
              className="flex-1 bg-white/5 border border-white/10 rounded-md px-2.5 py-1.5 text-[12px] text-white placeholder:text-white/30 outline-none focus:border-blue-400/40 font-mono"
            />
            <button
              onClick={() => {
                if (keyDraft.trim()) {
                  onSetApiKey(keyDraft)
                  setKeyDraft("")
                  setKeyOpen(false)
                  onModeChange("live")
                }
              }}
              disabled={!keyDraft.trim()}
              className="w-7 h-7 rounded-md flex items-center justify-center bg-blue-500 text-white disabled:bg-white/10 disabled:text-white/30 transition-colors"
              title="Save key"
            >
              <Check size={14} weight="bold" />
            </button>
          </div>
          {liveAvailable && (
            <button
              onClick={() => {
                onClearApiKey()
                onModeChange("canned")
                setKeyOpen(false)
              }}
              className="flex items-center gap-1 text-[10px] text-white/40 hover:text-red-300 mt-2 transition-colors"
            >
              <X size={11} weight="bold" />
              Clear stored key
            </button>
          )}
          <div className="flex items-start gap-1.5 mt-2.5 text-[10px] text-white/40 leading-relaxed">
            <Lightning size={11} weight="fill" className="text-amber-400/70 flex-shrink-0 mt-[1px]" />
            <span>Runs Claude Sonnet 4.6 directly from the browser. Fine for local demo; move to a proxy before deploying anywhere public.</span>
          </div>
        </div>
      )}
    </div>
  )
}
