import type { ClientMode } from "../lib/research"

interface ResearchModeToggleProps {
  mode: ClientMode
  liveAvailable: boolean
  onModeChange: (mode: ClientMode) => void
}

export function ResearchModeToggle({ mode, liveAvailable, onModeChange }: ResearchModeToggleProps): JSX.Element {
  const isLive = mode === "live" && liveAvailable
  const liveButUnavailable = mode === "live" && !liveAvailable

  const handleToggle = () => {
    onModeChange(mode === "canned" ? "live" : "canned")
  }

  let label: string
  let title: string
  let dotClass: string
  let pillClass: string

  if (isLive) {
    label = "live · claude"
    title = "Streaming from Claude (server proxy) — click to switch to canned"
    dotClass = "bg-emerald-400"
    pillClass = "border-emerald-400/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/15"
  } else if (liveButUnavailable) {
    label = "live · server offline"
    title = "Live mode set but the server proxy is unavailable. Make sure ANTHROPIC_API_KEY is set in .env.local and pnpm dev is running."
    dotClass = "bg-amber-400"
    pillClass = "border-amber-400/40 bg-amber-500/10 text-amber-300 hover:bg-amber-500/15"
  } else {
    label = "canned"
    title = liveAvailable
      ? "Canned scenarios — click to switch to live Claude"
      : "Canned scenarios. Live mode requires ANTHROPIC_API_KEY in .env.local on the dev server."
    dotClass = "bg-white/40"
    pillClass = "border-white/15 bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/80"
  }

  return (
    <div className="absolute bottom-4 left-20 z-30">
      <button
        onClick={handleToggle}
        title={title}
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-[11px] font-mono transition-colors ${pillClass}`}
      >
        <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
        {label}
      </button>
    </div>
  )
}
