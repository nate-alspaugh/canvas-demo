import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { DotGrid } from "./DotGrid"
import { usePanZoom, useWheelBinding } from "./usePanZoom"
import { useCanvasState } from "./useCanvasState"
import { StickyNoteView } from "./StickyNoteView"
import { TextItemView } from "./TextItemView"
import { CompanyCardView } from "./CompanyCardView"
import { ResearchCardView } from "./ResearchCardView"
import { Connections, GhostConnectionLine, anchorForSide, bestSides } from "./Connections"
import { ConnectionPorts, portPosition } from "./ConnectionPorts"
import { GroupBox } from "./GroupBox"
import { Toolbar } from "./Toolbar"
import { AskBar } from "./AskBar"
import { AppSidebar } from "./AppSidebar"
import { QuickAddMenu } from "./QuickAddMenu"
import { ResearchModeToggle } from "./ResearchModeToggle"
import { getClient, useResearchMode } from "../lib/research"
import type { CanvasItem, CanvasState, ItemId, Side } from "./types"
import { itemRect, itemSize } from "./types"

const MARQUEE_START_THRESHOLD = 3

export function CanvasPage(): JSX.Element {
  const store = useCanvasState()
  const pz = usePanZoom()
  const containerRef = useRef<HTMLDivElement>(null)
  useWheelBinding(pz.bindWheel, containerRef)

  const [selectedIds, setSelectedIds] = useState<Set<ItemId>>(new Set())
  const [editingId, setEditingId] = useState<ItemId | null>(null)
  const [hoveredId, setHoveredId] = useState<ItemId | null>(null)
  const [marquee, setMarquee] = useState<{ x0: number; y0: number; x1: number; y1: number } | null>(null)
  const [dragging, setDragging] = useState<boolean>(false)
  const [connecting, setConnecting] = useState<
    | { fromId: ItemId; fromSide: Side; cursor: { x: number; y: number } }
    | null
  >(null)
  const [deletingIds, setDeletingIds] = useState<Set<ItemId>>(new Set())
  const [quickAdd, setQuickAdd] = useState<{ screen: { x: number; y: number }; canvas: { x: number; y: number } } | null>(null)
  const research = useResearchMode()

  // History
  const historyPast = useRef<CanvasState[]>([])
  const historyFuture = useRef<CanvasState[]>([])
  const [historyVersion, setHistoryVersion] = useState(0)

  const snapshotBeforeChange = useCallback(() => {
    historyPast.current.push(store.snapshot())
    if (historyPast.current.length > 50) historyPast.current.shift()
    historyFuture.current = []
    setHistoryVersion((v) => v + 1)
  }, [store])

  const undo = useCallback(() => {
    const prev = historyPast.current.pop()
    if (!prev) return
    historyFuture.current.push(store.snapshot())
    store.restoreSnapshot(prev)
    setHistoryVersion((v) => v + 1)
  }, [store])

  const redo = useCallback(() => {
    const next = historyFuture.current.pop()
    if (!next) return
    historyPast.current.push(store.snapshot())
    store.restoreSnapshot(next)
    setHistoryVersion((v) => v + 1)
  }, [store])

  // Selection helpers
  const clearSelection = useCallback(() => setSelectedIds(new Set()), [])
  const selectOnly = useCallback((id: ItemId) => setSelectedIds(new Set([id])), [])
  const toggleSelection = useCallback((id: ItemId) => {
    setSelectedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  // Viewport center (canvas coords) for placing new items
  const viewportCenter = useCallback((): { x: number; y: number } => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return { x: 0, y: 0 }
    const cx = rect.width / 2
    const cy = rect.height / 2
    return pz.screenToCanvas(cx, cy)
  }, [pz])

  // Add operations
  const addCompanyAt = useCallback((symbol: string, at?: { x: number; y: number }) => {
    snapshotBeforeChange()
    const anchor = at ?? viewportCenter()
    const size = { width: 280, height: 180 }
    const existing = store.state.items.filter((i) => i.type === "company" && (i as { symbol: string }).symbol === symbol).length
    const jitter = at ? 0 : existing * 24
    store.addItem({
      type: "company",
      symbol,
      x: anchor.x - size.width / 2 + jitter,
      y: anchor.y - size.height / 2 + jitter,
    })
  }, [store, viewportCenter, snapshotBeforeChange])

  const addStickyAt = useCallback((x: number, y: number) => {
    snapshotBeforeChange()
    const item = store.addItem({
      type: "sticky",
      x: x - 100,
      y: y - 100,
      text: "",
      color: "yellow",
    })
    setEditingId(item.id)
    selectOnly(item.id)
  }, [store, selectOnly, snapshotBeforeChange])

  const addTextAt = useCallback((x: number, y: number) => {
    snapshotBeforeChange()
    const item = store.addItem({
      type: "text",
      x: x - 120,
      y: y - 20,
      text: "",
      fontSize: 20,
    })
    setEditingId(item.id)
    selectOnly(item.id)
  }, [store, selectOnly, snapshotBeforeChange])

  const addStickyAtCenter = useCallback(() => {
    const c = viewportCenter()
    addStickyAt(c.x, c.y)
  }, [addStickyAt, viewportCenter])

  const addTextAtCenter = useCallback(() => {
    const c = viewportCenter()
    addTextAt(c.x, c.y)
  }, [addTextAt, viewportCenter])

  // Delete with fade-out animation
  const deleteSelected = useCallback(() => {
    if (selectedIds.size === 0) return
    snapshotBeforeChange()
    const ids = Array.from(selectedIds)
    setDeletingIds(new Set(ids))
    setSelectedIds(new Set())
    setTimeout(() => {
      store.deleteItems(ids)
      setDeletingIds(new Set())
    }, 450)
  }, [selectedIds, store, snapshotBeforeChange])

  // Grouping
  const groupSelected = useCallback(() => {
    if (selectedIds.size < 2) return
    snapshotBeforeChange()
    store.addGroup(Array.from(selectedIds))
  }, [selectedIds, store, snapshotBeforeChange])

  // Mouse down on empty canvas → marquee or clear selection
  const onCanvasMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.target !== e.currentTarget && (e.target as HTMLElement).dataset.canvasSurface !== "1") return
    if (e.button !== 0) return
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const startX = e.clientX
    const startY = e.clientY
    const startCanvas = pz.screenToCanvas(startX - rect.left, startY - rect.top)
    const additive = e.shiftKey || e.metaKey
    if (!additive) clearSelection()

    let moved = false
    const prevSelection = new Set(selectedIds)

    const onMove = (ev: MouseEvent) => {
      const dx = Math.abs(ev.clientX - startX)
      const dy = Math.abs(ev.clientY - startY)
      if (!moved && dx + dy < MARQUEE_START_THRESHOLD) return
      moved = true
      const endCanvas = pz.screenToCanvas(ev.clientX - rect.left, ev.clientY - rect.top)
      const box = {
        x0: Math.min(startCanvas.x, endCanvas.x),
        y0: Math.min(startCanvas.y, endCanvas.y),
        x1: Math.max(startCanvas.x, endCanvas.x),
        y1: Math.max(startCanvas.y, endCanvas.y),
      }
      setMarquee(box)
      const hit = new Set<ItemId>(additive ? prevSelection : [])
      for (const item of store.state.items) {
        const r = itemRect(item)
        const overlaps = r.x < box.x1 && r.x + r.width > box.x0 && r.y < box.y1 && r.y + r.height > box.y0
        if (overlaps) hit.add(item.id)
      }
      setSelectedIds(hit)
    }
    const onUp = () => {
      setMarquee(null)
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseup", onUp)
    }
    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseup", onUp)
  }, [pz, clearSelection, selectedIds, store])

  // Mouse down on an item → select + drag
  const onItemMouseDown = useCallback((id: ItemId, e: React.MouseEvent) => {
    if (editingId === id) return
    if (e.button !== 0) return
    e.stopPropagation()

    const additive = e.shiftKey || e.metaKey
    let activeSelection: Set<ItemId>
    if (additive) {
      const next = new Set(selectedIds)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      setSelectedIds(next)
      activeSelection = next
    } else {
      if (!selectedIds.has(id)) {
        activeSelection = new Set([id])
        setSelectedIds(activeSelection)
      } else {
        activeSelection = selectedIds
      }
    }

    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const startX = e.clientX
    const startY = e.clientY
    const startPositions = new Map<ItemId, { x: number; y: number }>()
    for (const item of store.state.items) {
      if (activeSelection.has(item.id)) startPositions.set(item.id, { x: item.x, y: item.y })
    }

    let moved = false
    let didSnapshot = false

    const onMove = (ev: MouseEvent) => {
      const dx = (ev.clientX - startX) / pz.viewport.zoom
      const dy = (ev.clientY - startY) / pz.viewport.zoom
      if (!moved && Math.abs(dx) + Math.abs(dy) < 2) return
      if (!moved) {
        moved = true
        setDragging(true)
      }
      if (!didSnapshot) {
        snapshotBeforeChange()
        didSnapshot = true
      }
      const updates: Array<{ id: ItemId; patch: Partial<CanvasItem> }> = []
      for (const [iid, start] of startPositions) {
        updates.push({ id: iid, patch: { x: start.x + dx, y: start.y + dy } as Partial<CanvasItem> })
      }
      store.updateItems(updates)
    }
    const onUp = () => {
      setDragging(false)
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseup", onUp)
    }
    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseup", onUp)
  }, [editingId, selectedIds, store, pz.viewport.zoom, snapshotBeforeChange])

  // Connection drawing
  const startConnection = useCallback((fromId: ItemId, fromSide: Side, e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const cursor = pz.screenToCanvas(e.clientX - rect.left, e.clientY - rect.top)
    setConnecting({ fromId, fromSide, cursor })

    const onMove = (ev: MouseEvent) => {
      const c = pz.screenToCanvas(ev.clientX - rect.left, ev.clientY - rect.top)
      setConnecting((prev) => (prev ? { ...prev, cursor: c } : null))
    }
    const onUp = (ev: MouseEvent) => {
      const target = document.elementFromPoint(ev.clientX, ev.clientY) as HTMLElement | null
      const dropItemId = target?.closest<HTMLElement>("[data-item-id]")?.dataset.itemId
      if (dropItemId && dropItemId !== fromId) {
        const src = store.state.items.find((i) => i.id === fromId)
        const dst = store.state.items.find((i) => i.id === dropItemId)
        if (src && dst) {
          const { toSide } = bestSides(src, dst)
          snapshotBeforeChange()
          store.addConnection({ fromId, fromSide, toId: dropItemId, toSide })
        }
      }
      setConnecting(null)
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseup", onUp)
    }
    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseup", onUp)
  }, [pz, store, snapshotBeforeChange])

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (editingId) return
      const target = e.target as HTMLElement
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") return

      const cmd = e.metaKey || e.ctrlKey

      if (cmd && e.key === "z" && !e.shiftKey) { e.preventDefault(); undo(); return }
      if (cmd && (e.key === "Z" || (e.key === "z" && e.shiftKey))) { e.preventDefault(); redo(); return }
      if (cmd && e.key === "g") { e.preventDefault(); groupSelected(); return }
      if (e.key === "Backspace" || e.key === "Delete") { e.preventDefault(); deleteSelected(); return }
      if (e.key === "Escape") { clearSelection(); return }
      if (e.key === "s" || e.key === "S") {
        // Place at last known cursor, else center
        const c = cursorCanvasRef.current ?? viewportCenter()
        addStickyAt(c.x, c.y)
        return
      }
      if (e.key === "t" || e.key === "T") {
        const c = cursorCanvasRef.current ?? viewportCenter()
        addTextAt(c.x, c.y)
        return
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [editingId, undo, redo, groupSelected, deleteSelected, clearSelection, addStickyAt, addTextAt, viewportCenter])

  // Track cursor in canvas coords for keyboard-placed items
  const cursorCanvasRef = useRef<{ x: number; y: number } | null>(null)
  const onCanvasMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    cursorCanvasRef.current = pz.screenToCanvas(e.clientX - rect.left, e.clientY - rect.top)
  }, [pz])

  // Double-click on empty canvas → open quick-add menu at cursor
  const onCanvasDoubleClick = useCallback((e: React.MouseEvent) => {
    const isSurface = e.target === e.currentTarget || (e.target as HTMLElement).dataset.canvasSurface === "1"
    if (!isSurface) return
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const canvasPt = pz.screenToCanvas(e.clientX - rect.left, e.clientY - rect.top)
    setQuickAdd({
      screen: { x: e.clientX + 8, y: e.clientY + 8 },
      canvas: canvasPt,
    })
  }, [pz])

  // Ask flow
  const selectionSymbols = useMemo<string[]>(() => {
    const syms: string[] = []
    for (const item of store.state.items) {
      if (item.type === "company" && selectedIds.has(item.id)) syms.push(item.symbol)
    }
    return syms
  }, [store.state.items, selectedIds])

  const onAsk = useCallback(async (question: string, placeAt?: { x: number; y: number }) => {
    // Placement priority:
    // 1. Explicit placeAt (e.g. double-click position from QuickAddMenu)
    // 2. Midpoint of 2+ selected companies
    // 3. Right of single selected company
    // 4. Viewport center
    const selectedCompanies = store.state.items.filter((i) => i.type === "company" && selectedIds.has(i.id))
    const RW = 360
    const RH = 280
    let x: number
    let y: number
    if (placeAt) {
      x = placeAt.x - RW / 2
      y = placeAt.y - RH / 2
    } else if (selectedCompanies.length >= 2) {
      let cx = 0, cy = 0
      for (const c of selectedCompanies) {
        const center = { x: c.x + 140, y: c.y + 90 }
        cx += center.x
        cy += center.y
      }
      cx /= selectedCompanies.length
      cy /= selectedCompanies.length
      x = cx - RW / 2
      y = cy - RH / 2 + 240
    } else if (selectedCompanies.length === 1) {
      const c = selectedCompanies[0]
      x = c.x + 280 + 80
      y = c.y - 40
    } else {
      const c = viewportCenter()
      x = c.x - RW / 2
      y = c.y - RH / 2
    }

    snapshotBeforeChange()
    const researchItem = store.addItem({
      type: "research",
      x,
      y,
      query: question,
      content: "",
      status: "streaming",
      contextSymbols: [...selectionSymbols],
    })

    // Auto-connections from each selected company
    for (const c of selectedCompanies) {
      const src = c
      const dst = { ...researchItem, x, y }
      const { fromSide, toSide } = bestSides(src, dst as CanvasItem)
      store.addConnection({ fromId: src.id, fromSide, toId: researchItem.id, toSide })
    }

    // Stream chunks from the active client (canned or live Claude)
    const client = getClient(research.mode)
    let buffer = ""
    let sawError = false
    for await (const chunk of client.askQuestion({ question, selectionSymbols: [...selectionSymbols] })) {
      if (chunk.type === "text" && chunk.content) {
        buffer += chunk.content
        store.updateItem(researchItem.id, { content: buffer } as Partial<CanvasItem>)
      } else if (chunk.type === "error" && chunk.content) {
        sawError = true
        buffer = `**Error**\n\n${chunk.content}`
        store.updateItem(researchItem.id, { content: buffer } as Partial<CanvasItem>)
      } else if (chunk.type === "done") {
        store.updateItem(researchItem.id, { status: sawError ? "error" : "done" } as Partial<CanvasItem>)
      }
    }
  }, [store, selectedIds, selectionSymbols, viewportCenter, snapshotBeforeChange, research.mode])

  // Marquee render rect (in canvas coords)
  const marqueeEl = marquee ? (
    <div
      className="absolute pointer-events-none"
      style={{
        left: marquee.x0,
        top: marquee.y0,
        width: marquee.x1 - marquee.x0,
        height: marquee.y1 - marquee.y0,
        border: "1px solid rgba(59,130,246,0.8)",
        backgroundColor: "rgba(59,130,246,0.08)",
      }}
    />
  ) : null

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#0c0d0d] font-ui text-white">
      <AppSidebar />
      <div
        className="absolute top-0 right-0 bottom-0"
        style={{ left: 72 }}
      >
      <DotGrid
        ref={containerRef}
        viewport={pz.viewport}
        onMouseDown={onCanvasMouseDown}
        cursor={dragging ? "grabbing" : "default"}
      >
        {/* Surface listener for mouse tracking. Absolute full-area, under items. */}
        <div
          data-canvas-surface="1"
          className="absolute"
          style={{ left: -10000, top: -10000, width: 20000, height: 20000 }}
          onMouseMove={onCanvasMouseMove}
          onMouseDown={onCanvasMouseDown}
          onDoubleClick={onCanvasDoubleClick}
        />

        {/* Groups under items */}
        {store.state.groups.map((g) => (
          <GroupBox
            key={g.id}
            group={g}
            items={store.state.items}
            onRename={(name) => {
              snapshotBeforeChange()
              store.updateGroup(g.id, { name })
            }}
          />
        ))}

        {/* Items */}
        {store.state.items.map((item) => {
          const s = itemSize(item)
          const isSelected = selectedIds.has(item.id)
          const isHovered = hoveredId === item.id
          const isDeleting = deletingIds.has(item.id)
          const isEditing = editingId === item.id
          return (
            <div
              key={item.id}
              data-item-id={item.id}
              className="absolute transition-opacity"
              style={{
                left: item.x,
                top: item.y,
                width: s.width,
                height: item.type === "text" ? undefined : s.height,
                cursor: isEditing ? "text" : "move",
                opacity: isDeleting ? 0 : 1,
                filter: isDeleting ? "blur(8px)" : undefined,
                transform: isDeleting ? "scale(0.92)" : undefined,
                transition: isDeleting ? "all 0.45s ease-out" : "opacity 0.15s",
              }}
              onMouseDown={(e) => onItemMouseDown(item.id, e)}
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId((prev) => (prev === item.id ? null : prev))}
            >
              {item.type === "sticky" && (
                <StickyNoteView
                  item={item}
                  selected={isSelected}
                  startEditing={isEditing}
                  onTextChange={(text) => store.updateItem(item.id, { text } as Partial<CanvasItem>)}
                  onEditDone={() => setEditingId((prev) => (prev === item.id ? null : prev))}
                />
              )}
              {item.type === "text" && (
                <TextItemView
                  item={item}
                  selected={isSelected}
                  startEditing={isEditing}
                  onTextChange={(text) => store.updateItem(item.id, { text } as Partial<CanvasItem>)}
                  onEditDone={() => setEditingId((prev) => (prev === item.id ? null : prev))}
                />
              )}
              {item.type === "company" && <CompanyCardView item={item} selected={isSelected} />}
              {item.type === "research" && <ResearchCardView item={item} selected={isSelected} />}

              {(isHovered || isSelected) && !isEditing && (
                <ConnectionPorts item={item} onStartConnection={(side, e) => startConnection(item.id, side, e)} />
              )}
            </div>
          )
        })}

        {/* Connections layer */}
        <Connections items={store.state.items} connections={store.state.connections} />

        {/* Ghost line while drawing */}
        {connecting && (() => {
          const src = store.state.items.find((i) => i.id === connecting.fromId)
          if (!src) return null
          const from = anchorForSide(src, connecting.fromSide)
          return <GhostConnectionLine from={from} fromSide={connecting.fromSide} to={connecting.cursor} />
        })()}

        {/* Marquee */}
        {marqueeEl}
      </DotGrid>

      <Toolbar
        onAddSticky={addStickyAtCenter}
        onAddText={addTextAtCenter}
        onDelete={deleteSelected}
        onUndo={undo}
        onRedo={redo}
        canUndo={historyPast.current.length > 0}
        canRedo={historyFuture.current.length > 0}
        hasSelection={selectedIds.size > 0}
      />

      <AskBar onSubmit={(q) => onAsk(q)} selectionSymbols={selectionSymbols} />

      <QuickAddMenu
        open={quickAdd !== null}
        screenPos={quickAdd?.screen ?? { x: 0, y: 0 }}
        onClose={() => setQuickAdd(null)}
        onAddCompany={(symbol) => {
          if (!quickAdd) return
          addCompanyAt(symbol, quickAdd.canvas)
        }}
        onAsk={(question) => {
          if (!quickAdd) return
          onAsk(question, quickAdd.canvas)
        }}
      />

      {/* Corner zoom readout */}
      <div className="absolute bottom-4 left-4 text-white/40 text-xs font-mono pointer-events-none">
        {Math.round(pz.viewport.zoom * 100)}%
      </div>

      <ResearchModeToggle
        mode={research.mode}
        liveAvailable={research.liveAvailable}
        onModeChange={research.setMode}
        onSetApiKey={research.setApiKey}
        onClearApiKey={research.clearApiKey}
      />

      {/* Hotkey hint */}
      <div className="absolute bottom-4 right-4 text-white/30 text-[10px] font-mono pointer-events-none text-right leading-relaxed">
        <div>double-click to add · S sticky · T text · ⌘G group · ⌘Z undo · ⌫ delete</div>
        <div>drag from port to connect · ⌘-click multiselect</div>
      </div>

      {/* Silent historyVersion read to trigger re-renders */}
      <span className="hidden">{historyVersion}</span>
      </div>
    </div>
  )
}
