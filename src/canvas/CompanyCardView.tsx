import type { CompanyItem } from "./types"
import { getCompany } from "../lib/companies"

interface CompanyCardViewProps {
  item: CompanyItem
  selected: boolean
}

export function CompanyCardView({ item, selected }: CompanyCardViewProps): JSX.Element {
  const data = getCompany(item.symbol)
  if (!data) {
    return (
      <div
        className="p-4 rounded-xl bg-zinc-900 text-zinc-300 border border-white/10"
        style={{ width: 280, height: 180 }}
      >
        Unknown symbol: {item.symbol}
      </div>
    )
  }
  const positive = data.changePct >= 0

  return (
    <div
      className="flex flex-col gap-3 p-4 rounded-xl bg-white/5 backdrop-blur-card border"
      style={{
        width: 280,
        height: 180,
        borderColor: selected ? "#3b82f6" : "rgba(255,255,255,0.1)",
        boxShadow: selected ? "0 0 0 1px rgba(59,130,246,0.5) inset" : undefined,
      }}
    >
      <div className="flex items-center gap-2">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
          style={{ backgroundColor: data.accent, color: "#000" }}
        >
          {data.symbol.slice(0, 2)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-white font-semibold truncate">{data.symbol}</div>
          <div className="text-white/50 text-xs truncate">{data.name}</div>
        </div>
        <div className="text-right">
          <div className="text-white font-mono text-sm">${data.price.toFixed(2)}</div>
          <div className={`text-xs font-mono ${positive ? "text-emerald-400" : "text-red-400"}`}>
            {positive ? "+" : ""}{data.changePct.toFixed(2)}%
          </div>
        </div>
      </div>
      <div className="text-white/60 text-[11px] leading-tight">{data.sector}</div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-auto">
        {data.metrics.slice(0, 4).map((m) => (
          <div key={m.label} className="flex items-center justify-between text-[11px]">
            <span className="text-white/40">{m.label}</span>
            <span className="text-white/90 font-mono">{m.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
