import type { CanvasItem, Connection, Side } from "./types"
import { itemRect } from "./types"

interface ConnectionsProps {
  items: CanvasItem[]
  connections: Connection[]
}

interface Point { x: number; y: number }

function anchorForSide(item: CanvasItem, side: Side): Point {
  const r = itemRect(item)
  switch (side) {
    case "top": return { x: r.x + r.width / 2, y: r.y }
    case "bottom": return { x: r.x + r.width / 2, y: r.y + r.height }
    case "left": return { x: r.x, y: r.y + r.height / 2 }
    case "right": return { x: r.x + r.width, y: r.y + r.height / 2 }
  }
}

export function bestSides(a: CanvasItem, b: CanvasItem): { fromSide: Side; toSide: Side } {
  const ra = itemRect(a)
  const rb = itemRect(b)
  const ax = ra.x + ra.width / 2
  const ay = ra.y + ra.height / 2
  const bx = rb.x + rb.width / 2
  const by = rb.y + rb.height / 2
  const dx = bx - ax
  const dy = by - ay
  if (Math.abs(dx) > Math.abs(dy)) {
    return dx > 0 ? { fromSide: "right", toSide: "left" } : { fromSide: "left", toSide: "right" }
  }
  return dy > 0 ? { fromSide: "bottom", toSide: "top" } : { fromSide: "top", toSide: "bottom" }
}

function orthogonalPath(from: Point, fromSide: Side, to: Point, toSide: Side): string {
  const STANDOFF = 24
  const out1 = extend(from, fromSide, STANDOFF)
  const out2 = extend(to, toSide, STANDOFF)
  // Route: from → out1 → (corner) → out2 → to
  // Decide the "middle" based on the geometry.
  const horizontalFirst = fromSide === "right" || fromSide === "left"
  const mid: Point = horizontalFirst ? { x: out2.x, y: out1.y } : { x: out1.x, y: out2.y }
  const r = 8
  return [
    `M ${from.x} ${from.y}`,
    `L ${out1.x} ${out1.y}`,
    rounded(out1, mid, out2, r),
    `L ${to.x} ${to.y}`,
  ].join(" ")
}

function extend(p: Point, side: Side, dist: number): Point {
  switch (side) {
    case "top": return { x: p.x, y: p.y - dist }
    case "bottom": return { x: p.x, y: p.y + dist }
    case "left": return { x: p.x - dist, y: p.y }
    case "right": return { x: p.x + dist, y: p.y }
  }
}

// Build a rounded corner near `mid` between a→mid→b. For simplicity, emit a quadratic through mid.
function rounded(_a: Point, mid: Point, b: Point, _r: number): string {
  return `L ${mid.x} ${mid.y} L ${b.x} ${b.y}`
}

export function Connections({ items, connections }: ConnectionsProps): JSX.Element {
  const byId = new Map(items.map((i) => [i.id, i]))
  return (
    <svg
      className="absolute top-0 left-0 pointer-events-none"
      style={{ width: 1, height: 1, overflow: "visible" }}
    >
      {connections.map((c) => {
        const from = byId.get(c.fromId)
        const to = byId.get(c.toId)
        if (!from || !to) return null
        const p1 = anchorForSide(from, c.fromSide)
        const p2 = anchorForSide(to, c.toSide)
        return (
          <path
            key={c.id}
            d={orthogonalPath(p1, c.fromSide, p2, c.toSide)}
            fill="none"
            stroke="rgba(59,130,246,0.65)"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )
      })}
    </svg>
  )
}

export function GhostConnectionLine({ from, fromSide, to }: { from: Point; fromSide: Side; to: Point }): JSX.Element {
  // Infer target side based on relative position
  const dx = to.x - from.x
  const dy = to.y - from.y
  const toSide: Side = Math.abs(dx) > Math.abs(dy)
    ? (dx > 0 ? "left" : "right")
    : (dy > 0 ? "top" : "bottom")
  return (
    <svg className="absolute top-0 left-0 pointer-events-none" style={{ width: 1, height: 1, overflow: "visible" }}>
      <path
        d={orthogonalPath(from, fromSide, to, toSide)}
        fill="none"
        stroke="rgba(59,130,246,0.5)"
        strokeWidth={2}
        strokeLinecap="round"
        strokeDasharray=""
      />
    </svg>
  )
}

export { anchorForSide }
