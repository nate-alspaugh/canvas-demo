import { useEffect, useRef, useState } from "react"
import type { StickyItem } from "./types"

const STICKY_COLORS: Record<NonNullable<StickyItem["color"]>, { bg: string; border: string }> = {
  yellow: { bg: "#fef3a8", border: "#e8d66f" },
  blue: { bg: "#bfe4fe", border: "#8cc7ee" },
  pink: { bg: "#fbc7d6", border: "#e99bb2" },
  green: { bg: "#c8ecc5", border: "#92cf8e" },
}

interface StickyNoteViewProps {
  item: StickyItem
  selected: boolean
  onTextChange: (text: string) => void
  startEditing: boolean
  onEditDone: () => void
}

export function StickyNoteView({ item, selected, onTextChange, startEditing, onEditDone }: StickyNoteViewProps): JSX.Element {
  const [editing, setEditing] = useState(startEditing)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const palette = STICKY_COLORS[item.color ?? "yellow"]

  useEffect(() => {
    if (startEditing) setEditing(true)
  }, [startEditing])

  useEffect(() => {
    if (editing) {
      textareaRef.current?.focus()
      textareaRef.current?.select()
    }
  }, [editing])

  return (
    <div
      className="flex flex-col p-4 shadow-lg rounded-sm relative"
      style={{
        width: 200,
        height: 200,
        backgroundColor: palette.bg,
        outline: selected ? "2px solid #3b82f6" : "none",
        outlineOffset: 2,
        transform: "rotate(-0.4deg)",
      }}
      onDoubleClick={(e) => {
        e.stopPropagation()
        setEditing(true)
      }}
    >
      {editing ? (
        <textarea
          ref={textareaRef}
          className="w-full h-full bg-transparent resize-none outline-none text-zinc-900 text-sm leading-snug font-medium"
          value={item.text}
          onChange={(e) => onTextChange(e.target.value)}
          onBlur={() => {
            setEditing(false)
            onEditDone()
          }}
          onMouseDown={(e) => e.stopPropagation()}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              setEditing(false)
              onEditDone()
            }
          }}
          placeholder="Sticky..."
        />
      ) : (
        <div className="w-full h-full text-zinc-900 text-sm leading-snug font-medium whitespace-pre-wrap break-words overflow-hidden">
          {item.text || <span className="opacity-40">Sticky…</span>}
        </div>
      )}
    </div>
  )
}
