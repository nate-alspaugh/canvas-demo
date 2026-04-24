import type { ResearchItem } from "./types"

interface ResearchCardViewProps {
  item: ResearchItem
  selected: boolean
}

export function ResearchCardView({ item, selected }: ResearchCardViewProps): JSX.Element {
  return (
    <div
      className="flex flex-col gap-3 p-4 rounded-xl bg-white/[0.04] backdrop-blur-card border overflow-hidden"
      style={{
        width: 360,
        height: 280,
        borderColor: selected ? "#3b82f6" : "rgba(255,255,255,0.1)",
      }}
    >
      <div className="flex items-start gap-2">
        <div className="w-6 h-6 rounded-md bg-blue-500/20 flex items-center justify-center flex-shrink-0">
          <div className="w-3 h-3 rounded-sm bg-blue-400" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-white/50 text-[10px] uppercase tracking-wider">Research</div>
          <div className="text-white text-sm font-medium truncate">{item.query}</div>
          {item.contextSymbols.length > 0 && (
            <div className="flex gap-1 mt-1">
              {item.contextSymbols.map((s) => (
                <span key={s} className="text-[10px] font-mono text-white/60 bg-white/5 px-1.5 py-0.5 rounded">{s}</span>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto text-[12px] leading-relaxed text-white/80 whitespace-pre-wrap">
        {item.content}
        {item.status === "streaming" && (
          <span className="inline-block w-1.5 h-3 align-middle ml-0.5 bg-blue-400 animate-pulse" />
        )}
      </div>
      {item.status === "streaming" && (
        <div className="text-[10px] text-blue-400/70 font-mono">streaming…</div>
      )}
    </div>
  )
}
