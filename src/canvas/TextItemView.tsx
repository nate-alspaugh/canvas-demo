import { useEffect, useRef, useState } from "react"
import type { TextItem } from "./types"

interface TextItemViewProps {
  item: TextItem
  selected: boolean
  onTextChange: (text: string) => void
  startEditing: boolean
  onEditDone: () => void
}

export function TextItemView({ item, selected, onTextChange, startEditing, onEditDone }: TextItemViewProps): JSX.Element {
  const [editing, setEditing] = useState(startEditing)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (startEditing) setEditing(true)
  }, [startEditing])

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [editing])

  return (
    <div
      className="relative"
      style={{
        minWidth: 240,
        outline: selected ? "2px solid #3b82f6" : "none",
        outlineOffset: 4,
        borderRadius: 4,
      }}
      onDoubleClick={(e) => {
        e.stopPropagation()
        setEditing(true)
      }}
    >
      {editing ? (
        <textarea
          ref={inputRef}
          className="w-full bg-transparent resize-none outline-none text-white font-medium"
          style={{ fontSize: item.fontSize }}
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
          placeholder="Text…"
          rows={1}
        />
      ) : (
        <div
          className="text-white font-medium whitespace-pre-wrap break-words cursor-text"
          style={{ fontSize: item.fontSize, minHeight: item.fontSize + 8 }}
        >
          {item.text || <span className="opacity-40">Text…</span>}
        </div>
      )}
    </div>
  )
}
