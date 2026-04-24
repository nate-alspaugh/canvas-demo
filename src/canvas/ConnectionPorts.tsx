import type { CanvasItem, Side } from "./types"
import { itemRect } from "./types"

interface ConnectionPortsProps {
  item: CanvasItem
  onStartConnection: (side: Side, e: React.MouseEvent) => void
}

const SIDES: Side[] = ["top", "right", "bottom", "left"]

export function ConnectionPorts({ item, onStartConnection }: ConnectionPortsProps): JSX.Element {
  const r = itemRect(item)
  return (
    <>
      {SIDES.map((side) => {
        const pos = portPosition(side, r.width, r.height)
        return (
          <button
            key={side}
            className="absolute w-3 h-3 rounded-full bg-blue-500 border-2 border-white/80 hover:scale-125 transition-transform"
            style={{
              left: pos.x - 6,
              top: pos.y - 6,
              cursor: "crosshair",
            }}
            onMouseDown={(e) => {
              e.stopPropagation()
              e.preventDefault()
              onStartConnection(side, e)
            }}
          />
        )
      })}
    </>
  )
}

function portPosition(side: Side, w: number, h: number): { x: number; y: number } {
  switch (side) {
    case "top": return { x: w / 2, y: 0 }
    case "bottom": return { x: w / 2, y: h }
    case "left": return { x: 0, y: h / 2 }
    case "right": return { x: w, y: h / 2 }
  }
}

export { portPosition }
