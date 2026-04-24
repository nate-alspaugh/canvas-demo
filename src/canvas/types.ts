export type ItemId = string
export type ConnectionId = string
export type GroupId = string

export type Side = "top" | "right" | "bottom" | "left"

export interface StickyItem {
  id: ItemId
  type: "sticky"
  x: number
  y: number
  text: string
  color?: "yellow" | "blue" | "pink" | "green"
}

export interface TextItem {
  id: ItemId
  type: "text"
  x: number
  y: number
  text: string
  fontSize: number
}

export interface CompanyItem {
  id: ItemId
  type: "company"
  x: number
  y: number
  symbol: string
}

export type ResearchStatus = "streaming" | "done" | "error"

export interface ResearchItem {
  id: ItemId
  type: "research"
  x: number
  y: number
  query: string
  content: string
  status: ResearchStatus
  contextSymbols: string[]
}

export type CanvasItem = StickyItem | TextItem | CompanyItem | ResearchItem

export interface Connection {
  id: ConnectionId
  fromId: ItemId
  toId: ItemId
  fromSide: Side
  toSide: Side
}

export interface Group {
  id: GroupId
  name: string
  childIds: ItemId[]
}

export interface CanvasState {
  items: CanvasItem[]
  connections: Connection[]
  groups: Group[]
}

export const ITEM_SIZES: Record<CanvasItem["type"], { width: number; height: number }> = {
  sticky: { width: 200, height: 200 },
  text: { width: 240, height: 40 },
  company: { width: 280, height: 180 },
  research: { width: 360, height: 280 },
}

export function itemSize(item: CanvasItem): { width: number; height: number } {
  return ITEM_SIZES[item.type]
}

export function itemRect(item: CanvasItem): { x: number; y: number; width: number; height: number } {
  const s = itemSize(item)
  return { x: item.x, y: item.y, width: s.width, height: s.height }
}

export function itemCenter(item: CanvasItem): { x: number; y: number } {
  const s = itemSize(item)
  return { x: item.x + s.width / 2, y: item.y + s.height / 2 }
}
