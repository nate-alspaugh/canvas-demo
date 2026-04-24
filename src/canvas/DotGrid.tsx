import type { ReactNode } from "react"
import { forwardRef } from "react"
import type { Viewport } from "./usePanZoom"

interface DotGridProps {
  viewport: Viewport
  children?: ReactNode
  onMouseDown?: (e: React.MouseEvent) => void
  cursor?: string
  className?: string
}

export const DotGrid = forwardRef<HTMLDivElement, DotGridProps>(function DotGrid(
  { viewport, children, onMouseDown, cursor, className },
  ref,
): JSX.Element {
  const { panX, panY, zoom } = viewport
  return (
    <div
      ref={ref}
      className={`relative h-full w-full overflow-hidden select-none ${className ?? ""}`}
      style={{
        cursor,
        backgroundColor: "#0c0d0d",
        backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.08) ${1.5 * zoom}px, transparent ${1.5 * zoom}px)`,
        backgroundSize: `${24 * zoom}px ${24 * zoom}px`,
        backgroundPosition: `${panX}px ${panY}px`,
      }}
      onMouseDown={onMouseDown}
    >
      <div
        className="absolute top-0 left-0"
        style={{
          transform: `translate(${panX}px, ${panY}px) scale(${zoom})`,
          transformOrigin: "0 0",
          width: 1,
          height: 1,
        }}
      >
        {children}
      </div>
    </div>
  )
})
