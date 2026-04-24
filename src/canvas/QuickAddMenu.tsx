import { useEffect, useRef, useState } from "react"
import { Buildings, Sparkle, ArrowLeft, MagnifyingGlass } from "@phosphor-icons/react"
import { PRESET_SYMBOLS, getCompany } from "../lib/companies"

type MenuView = "root" | "company" | "ask"

interface QuickAddMenuProps {
  open: boolean
  screenPos: { x: number; y: number }
  onClose: () => void
  onAddCompany: (symbol: string) => void
  onAsk: (question: string) => void
}

const MENU_WIDTH = 260

export function QuickAddMenu({ open, screenPos, onClose, onAddCompany, onAsk }: QuickAddMenuProps): JSX.Element | null {
  const [view, setView] = useState<MenuView>("root")
  const [filter, setFilter] = useState("")
  const [askValue, setAskValue] = useState("")
  const rootRef = useRef<HTMLDivElement>(null)
  const filterInputRef = useRef<HTMLInputElement>(null)
  const askInputRef = useRef<HTMLInputElement>(null)

  // Reset state each time the menu opens
  useEffect(() => {
    if (open) {
      setView("root")
      setFilter("")
      setAskValue("")
    }
  }, [open])

  // Focus the appropriate input when entering a sub-view
  useEffect(() => {
    if (view === "company") filterInputRef.current?.focus()
    if (view === "ask") askInputRef.current?.focus()
  }, [view])

  // Click outside → close
  useEffect(() => {
    if (!open) return
    const handler = (e: MouseEvent) => {
      if (!rootRef.current) return
      if (!rootRef.current.contains(e.target as Node)) onClose()
    }
    // Delay one tick so the opening double-click doesn't immediately close it
    const t = setTimeout(() => window.addEventListener("mousedown", handler), 0)
    return () => {
      clearTimeout(t)
      window.removeEventListener("mousedown", handler)
    }
  }, [open, onClose])

  // Escape closes
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (view === "root") onClose()
        else setView("root")
      }
    }
    window.addEventListener("keydown", handler)
    return () => window.removeEventListener("keydown", handler)
  }, [open, view, onClose])

  if (!open) return null

  // Clamp to viewport so menu doesn't escape edges
  const vw = typeof window !== "undefined" ? window.innerWidth : 1200
  const vh = typeof window !== "undefined" ? window.innerHeight : 800
  const left = Math.min(screenPos.x, vw - MENU_WIDTH - 16)
  const top = Math.min(screenPos.y, vh - 300)

  const filteredSymbols = PRESET_SYMBOLS.filter((s) => {
    if (!filter.trim()) return true
    const q = filter.toLowerCase()
    const c = getCompany(s)
    return s.toLowerCase().includes(q) || (c?.name ?? "").toLowerCase().includes(q)
  })

  return (
    <div
      ref={rootRef}
      className="fixed z-50 rounded-xl border border-white/10 bg-[#141415]/95 backdrop-blur-xl shadow-2xl overflow-hidden"
      style={{ left, top, width: MENU_WIDTH }}
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
    >
      {view === "root" && (
        <div className="py-1.5">
          <MenuHeader>Quick add</MenuHeader>
          <MenuItem
            icon={<Buildings size={16} weight="regular" />}
            label="Add a company"
            description="Drop a company card"
            onClick={() => setView("company")}
          />
          <MenuItem
            icon={<Sparkle size={16} weight="fill" />}
            label="Ask a question"
            description="Generate a research report"
            onClick={() => setView("ask")}
            accent
          />
        </div>
      )}

      {view === "company" && (
        <div className="py-1.5">
          <SubHeader onBack={() => setView("root")}>Add a company</SubHeader>
          <div className="px-2 pb-1.5">
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-white/5 border border-white/5">
              <MagnifyingGlass size={14} weight="regular" className="text-white/40" />
              <input
                ref={filterInputRef}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && filteredSymbols.length > 0) {
                    onAddCompany(filteredSymbols[0])
                    onClose()
                  }
                }}
                placeholder="Search tickers…"
                className="flex-1 bg-transparent outline-none text-white text-sm placeholder:text-white/30"
              />
            </div>
          </div>
          <div className="max-h-[260px] overflow-y-auto">
            {filteredSymbols.length === 0 ? (
              <div className="px-4 py-3 text-white/40 text-xs">No matches</div>
            ) : (
              filteredSymbols.map((s) => {
                const c = getCompany(s)
                if (!c) return null
                return (
                  <button
                    key={s}
                    onClick={() => {
                      onAddCompany(s)
                      onClose()
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 hover:bg-white/5 transition-colors text-left"
                  >
                    <div
                      className="w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-[11px] font-bold"
                      style={{ backgroundColor: c.accent, color: "#000" }}
                    >
                      {s.slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-white text-sm font-mono">{s}</div>
                      <div className="text-white/50 text-xs truncate">{c.name}</div>
                    </div>
                    <div className="text-white/40 text-[10px] font-mono">${c.price.toFixed(2)}</div>
                  </button>
                )
              })
            )}
          </div>
        </div>
      )}

      {view === "ask" && (
        <div className="py-1.5">
          <SubHeader onBack={() => setView("root")}>Ask a question</SubHeader>
          <div className="px-2 pb-2 pt-1">
            <textarea
              ref={askInputRef as unknown as React.RefObject<HTMLTextAreaElement>}
              value={askValue}
              onChange={(e) => setAskValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault()
                  const v = askValue.trim()
                  if (v) {
                    onAsk(v)
                    onClose()
                  }
                }
              }}
              rows={3}
              placeholder="What do you want to know?"
              className="w-full bg-white/5 border border-white/5 rounded-md px-3 py-2 text-white text-sm placeholder:text-white/30 outline-none resize-none focus:border-blue-400/40"
            />
            <div className="flex items-center justify-between mt-2">
              <div className="text-[10px] text-white/30">Enter to send · Shift+Enter for newline</div>
              <button
                onClick={() => {
                  const v = askValue.trim()
                  if (v) {
                    onAsk(v)
                    onClose()
                  }
                }}
                disabled={!askValue.trim()}
                className="text-xs font-medium px-3 py-1 rounded-md bg-blue-500 text-white disabled:bg-white/10 disabled:text-white/30 transition-colors"
              >
                Ask
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function MenuHeader({ children }: { children: React.ReactNode }): JSX.Element {
  return (
    <div className="px-3 pt-1 pb-1 text-[10px] uppercase tracking-wider font-semibold text-white/40">
      {children}
    </div>
  )
}

function SubHeader({ onBack, children }: { onBack: () => void; children: React.ReactNode }): JSX.Element {
  return (
    <div className="flex items-center gap-1 px-2 pt-1 pb-1.5">
      <button
        onClick={onBack}
        className="w-6 h-6 flex items-center justify-center rounded-md hover:bg-white/10 text-white/60"
        title="Back"
      >
        <ArrowLeft size={14} weight="regular" />
      </button>
      <div className="text-[10px] uppercase tracking-wider font-semibold text-white/60">{children}</div>
    </div>
  )
}

function MenuItem({
  icon,
  label,
  description,
  onClick,
  accent,
}: {
  icon: React.ReactNode
  label: string
  description: string
  onClick: () => void
  accent?: boolean
}): JSX.Element {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-white/5 transition-colors text-left"
    >
      <div
        className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center ${
          accent ? "bg-blue-500/20 text-blue-300" : "bg-white/5 text-white/80"
        }`}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-white text-sm font-medium">{label}</div>
        <div className="text-white/45 text-[11px]">{description}</div>
      </div>
    </button>
  )
}
