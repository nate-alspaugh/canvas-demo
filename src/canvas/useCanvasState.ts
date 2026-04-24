import { useCallback, useEffect, useRef, useState } from "react"
import { nanoid } from "nanoid"
import type {
  CanvasItem,
  CanvasState,
  Connection,
  Group,
  ItemId,
  Side,
} from "./types"

const STORAGE_KEY = "canvas-demo-state-v1"

function readState(): CanvasState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return { items: [], connections: [], groups: [] }
    const parsed = JSON.parse(raw) as CanvasState
    return {
      items: parsed.items ?? [],
      connections: parsed.connections ?? [],
      groups: parsed.groups ?? [],
    }
  } catch {
    return { items: [], connections: [], groups: [] }
  }
}

function writeState(state: CanvasState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // localStorage quota — silently ignore for demo purposes
  }
}

export interface UseCanvasStateReturn {
  state: CanvasState
  addItem: (item: Omit<CanvasItem, "id"> & { id?: ItemId }) => CanvasItem
  updateItem: (id: ItemId, patch: Partial<CanvasItem>) => void
  updateItems: (updates: Array<{ id: ItemId; patch: Partial<CanvasItem> }>) => void
  deleteItems: (ids: ItemId[]) => void
  addConnection: (conn: Omit<Connection, "id">) => Connection
  deleteConnection: (id: string) => void
  addGroup: (childIds: ItemId[], name?: string) => Group
  updateGroup: (id: string, patch: Partial<Group>) => void
  removeGroup: (id: string) => void
  restoreSnapshot: (snapshot: CanvasState) => void
  snapshot: () => CanvasState
}

export function useCanvasState(): UseCanvasStateReturn {
  const [state, setState] = useState<CanvasState>(readState)
  const stateRef = useRef(state)
  stateRef.current = state

  useEffect(() => {
    writeState(state)
  }, [state])

  const addItem = useCallback<UseCanvasStateReturn["addItem"]>((item) => {
    const full = { ...item, id: item.id ?? nanoid(8) } as CanvasItem
    setState((prev) => ({ ...prev, items: [...prev.items, full] }))
    return full
  }, [])

  const updateItem = useCallback<UseCanvasStateReturn["updateItem"]>((id, patch) => {
    setState((prev) => ({
      ...prev,
      items: prev.items.map((it) => (it.id === id ? ({ ...it, ...patch } as CanvasItem) : it)),
    }))
  }, [])

  const updateItems = useCallback<UseCanvasStateReturn["updateItems"]>((updates) => {
    setState((prev) => {
      const byId = new Map(updates.map((u) => [u.id, u.patch]))
      return {
        ...prev,
        items: prev.items.map((it) => {
          const patch = byId.get(it.id)
          return patch ? ({ ...it, ...patch } as CanvasItem) : it
        }),
      }
    })
  }, [])

  const deleteItems = useCallback<UseCanvasStateReturn["deleteItems"]>((ids) => {
    const idSet = new Set(ids)
    setState((prev) => ({
      items: prev.items.filter((it) => !idSet.has(it.id)),
      connections: prev.connections.filter((c) => !idSet.has(c.fromId) && !idSet.has(c.toId)),
      groups: prev.groups
        .map((g) => ({ ...g, childIds: g.childIds.filter((cid) => !idSet.has(cid)) }))
        .filter((g) => g.childIds.length >= 2),
    }))
  }, [])

  const addConnection = useCallback<UseCanvasStateReturn["addConnection"]>((conn) => {
    const full: Connection = { ...conn, id: nanoid(8) }
    setState((prev) => ({ ...prev, connections: [...prev.connections, full] }))
    return full
  }, [])

  const deleteConnection = useCallback<UseCanvasStateReturn["deleteConnection"]>((id) => {
    setState((prev) => ({ ...prev, connections: prev.connections.filter((c) => c.id !== id) }))
  }, [])

  const addGroup = useCallback<UseCanvasStateReturn["addGroup"]>((childIds, name) => {
    const group: Group = { id: nanoid(8), name: name ?? "Group", childIds }
    setState((prev) => {
      const idSet = new Set(childIds)
      const cleanedGroups = prev.groups
        .map((g) => ({ ...g, childIds: g.childIds.filter((cid) => !idSet.has(cid)) }))
        .filter((g) => g.childIds.length >= 2)
      return { ...prev, groups: [...cleanedGroups, group] }
    })
    return group
  }, [])

  const updateGroup = useCallback<UseCanvasStateReturn["updateGroup"]>((id, patch) => {
    setState((prev) => ({
      ...prev,
      groups: prev.groups.map((g) => (g.id === id ? { ...g, ...patch } : g)),
    }))
  }, [])

  const removeGroup = useCallback<UseCanvasStateReturn["removeGroup"]>((id) => {
    setState((prev) => ({ ...prev, groups: prev.groups.filter((g) => g.id !== id) }))
  }, [])

  const restoreSnapshot = useCallback<UseCanvasStateReturn["restoreSnapshot"]>((snap) => {
    setState(snap)
  }, [])

  const snapshot = useCallback<UseCanvasStateReturn["snapshot"]>(() => {
    return JSON.parse(JSON.stringify(stateRef.current)) as CanvasState
  }, [])

  return {
    state,
    addItem,
    updateItem,
    updateItems,
    deleteItems,
    addConnection,
    deleteConnection,
    addGroup,
    updateGroup,
    removeGroup,
    restoreSnapshot,
    snapshot,
  }
}

export type { Side }
