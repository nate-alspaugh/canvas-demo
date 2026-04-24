import { useState } from "react"
import { Sparkle } from "@phosphor-icons/react"

interface AskBarProps {
  onSubmit: (question: string) => void
  selectionSymbols: string[]
}

export function AskBar({ onSubmit, selectionSymbols }: AskBarProps): JSX.Element {
  const [value, setValue] = useState("")

  const placeholder = selectionSymbols.length === 0
    ? "Ask anything about your canvas…"
    : selectionSymbols.length === 1
    ? `Ask about ${selectionSymbols[0]}…`
    : `Ask about ${selectionSymbols.slice(0, 2).join(" + ")}${selectionSymbols.length > 2 ? ` + ${selectionSymbols.length - 2} more` : ""}…`

  const handleSubmit = () => {
    const q = value.trim()
    if (!q) return
    onSubmit(q)
    setValue("")
  }

  return (
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 w-[640px] max-w-[90vw]">
      <div className="flex items-center gap-3 rounded-full border border-white/15 bg-black/70 backdrop-blur-xl px-4 py-3 shadow-2xl">
        <Sparkle size={18} weight="fill" className="text-blue-400 flex-shrink-0" />
        {selectionSymbols.length > 0 && (
          <div className="flex gap-1 flex-shrink-0">
            {selectionSymbols.slice(0, 3).map((s) => (
              <span key={s} className="text-[10px] font-mono text-white bg-blue-500/20 border border-blue-400/30 px-1.5 py-0.5 rounded">
                {s}
              </span>
            ))}
            {selectionSymbols.length > 3 && (
              <span className="text-[10px] font-mono text-white/60 px-1">+{selectionSymbols.length - 3}</span>
            )}
          </div>
        )}
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault()
              handleSubmit()
            }
          }}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-white placeholder:text-white/30 text-sm outline-none"
        />
        <button
          onClick={handleSubmit}
          disabled={!value.trim()}
          className="text-xs font-medium px-3 py-1.5 rounded-full bg-blue-500 text-white disabled:bg-white/10 disabled:text-white/30 transition-colors"
        >
          Ask
        </button>
      </div>
    </div>
  )
}
