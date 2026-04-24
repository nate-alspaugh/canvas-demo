import { useEffect, useRef, useState } from "react"
import type { CanvasItem, Group } from "./types"
import { itemRect } from "./types"

const PADDING = 16
const HEADER = 32

interface GroupBoxProps {
  group: Group
  items: CanvasItem[]
  onRename: (name: string) => void
}

export function GroupBox({ group, items, onRename }: GroupBoxProps): JSX.Element | null {
  const children = items.filter((i) => group.childIds.includes(i.id))
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(group.name)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setDraft(group.name)
  }, [group.name])

  useEffect(() => {
    if (editing) inputRef.current?.select()
  }, [editing])

  if (children.length === 0) return null
  const bounds = computeBounds(children)

  return (
    <div
      className="absolute pointer-events-none"
      style={{
        left: bounds.x,
        top: bounds.y - HEADER,
        width: bounds.width,
        height: bounds.height + HEADER,
      }}
    >
      <div
        className="absolute top-0 left-0 right-0 flex items-center pointer-events-auto"
        style={{ height: HEADER }}
      >
        {editing ? (
          <input
            ref={inputRef}
            className="bg-transparent outline-none text-white/80 text-xs font-semibold tracking-wide uppercase"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={() => {
              setEditing(false)
              onRename(draft.trim() || "Group")
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === "Escape") {
                ;(e.target as HTMLInputElement).blur()
              }
            }}
            onMouseDown={(e) => e.stopPropagation()}
          />
        ) : (
          <button
            className="text-white/60 text-xs font-semibold tracking-wide uppercase hover:text-white/90"
            onDoubleClick={(e) => {
              e.stopPropagation()
              setEditing(true)
            }}
            onMouseDown={(e) => e.stopPropagation()}
          >
            {group.name}
          </button>
        )}
      </div>
      <div
        className="absolute border-2 border-dashed rounded-xl"
        style={{
          top: HEADER,
          left: 0,
          right: 0,
          bottom: 0,
          borderColor: "rgba(255,255,255,0.15)",
          backgroundColor: "rgba(255,255,255,0.015)",
        }}
      />
    </div>
  )
}

function computeBounds(items: CanvasItem[]): { x: number; y: number; width: number; height: number } {
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  for (const item of items) {
    const r = itemRect(item)
    minX = Math.min(minX, r.x)
    minY = Math.min(minY, r.y)
    maxX = Math.max(maxX, r.x + r.width)
    maxY = Math.max(maxY, r.y + r.height)
  }
  return {
    x: minX - PADDING,
    y: minY - PADDING,
    width: maxX - minX + PADDING * 2,
    height: maxY - minY + PADDING * 2,
  }
}
