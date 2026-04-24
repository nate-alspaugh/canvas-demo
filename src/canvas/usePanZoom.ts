import { useCallback, useEffect, useRef, useState } from "react"

export interface Viewport {
  panX: number
  panY: number
  zoom: number
}

const MIN_ZOOM = 0.2
const MAX_ZOOM = 2.5

export interface UsePanZoomReturn {
  viewport: Viewport
  setViewport: (v: Viewport) => void
  screenToCanvas: (sx: number, sy: number) => { x: number; y: number }
  canvasToScreen: (x: number, y: number) => { sx: number; sy: number }
  bindWheel: (containerEl: HTMLElement | null) => void
  isPanning: boolean
  onPanMouseDown: (e: React.MouseEvent) => void
}

export function usePanZoom(): UsePanZoomReturn {
  const [viewport, setViewport] = useState<Viewport>({ panX: 0, panY: 0, zoom: 1 })
  const viewportRef = useRef(viewport)
  viewportRef.current = viewport
  const [isPanning, setIsPanning] = useState(false)

  const screenToCanvas = useCallback((sx: number, sy: number) => {
    const v = viewportRef.current
    return { x: (sx - v.panX) / v.zoom, y: (sy - v.panY) / v.zoom }
  }, [])

  const canvasToScreen = useCallback((x: number, y: number) => {
    const v = viewportRef.current
    return { sx: x * v.zoom + v.panX, sy: y * v.zoom + v.panY }
  }, [])

  const bindWheel = useCallback((el: HTMLElement | null) => {
    // Attach native listener so we can preventDefault (React wheel listeners are passive)
    if (!el) return
    const handler = (e: WheelEvent) => {
      e.preventDefault()
      // Trackpad pinch uses ctrlKey, deltaY maps to zoom
      if (e.ctrlKey || e.metaKey) {
        const rect = el.getBoundingClientRect()
        const sx = e.clientX - rect.left
        const sy = e.clientY - rect.top
        const cur = viewportRef.current
        const canvasX = (sx - cur.panX) / cur.zoom
        const canvasY = (sy - cur.panY) / cur.zoom
        const zoomDelta = Math.exp(-e.deltaY * 0.01)
        const newZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, cur.zoom * zoomDelta))
        const panX = sx - canvasX * newZoom
        const panY = sy - canvasY * newZoom
        setViewport({ panX, panY, zoom: newZoom })
      } else {
        const cur = viewportRef.current
        setViewport({ ...cur, panX: cur.panX - e.deltaX, panY: cur.panY - e.deltaY })
      }
    }
    el.addEventListener("wheel", handler, { passive: false })
    // Return cleanup via closure — caller should re-call on unmount. But since we don't expose cleanup,
    // we rely on the ref attaching only once per mount. The effect below handles that.
    return () => el.removeEventListener("wheel", handler)
  }, [])

  const onPanMouseDown = useCallback((e: React.MouseEvent) => {
    // Middle-click or space+drag; exposed for container to decide
    const startX = e.clientX
    const startY = e.clientY
    const startPanX = viewportRef.current.panX
    const startPanY = viewportRef.current.panY
    setIsPanning(true)
    const onMove = (ev: MouseEvent) => {
      setViewport({
        ...viewportRef.current,
        panX: startPanX + (ev.clientX - startX),
        panY: startPanY + (ev.clientY - startY),
      })
    }
    const onUp = () => {
      setIsPanning(false)
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseup", onUp)
    }
    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseup", onUp)
  }, [])

  return { viewport, setViewport, screenToCanvas, canvasToScreen, bindWheel, isPanning, onPanMouseDown }
}

// Re-attach wheel listener when container ref changes
export function useWheelBinding(bindWheel: UsePanZoomReturn["bindWheel"], ref: React.RefObject<HTMLElement | null>): void {
  useEffect(() => {
    if (!ref.current) return
    const cleanup = bindWheel(ref.current)
    return cleanup
  }, [bindWheel, ref])
}
