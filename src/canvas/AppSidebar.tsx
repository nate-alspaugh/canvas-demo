import {
  House,
  ChartLineUp,
  Microscope,
  Database,
  Target,
  Polygon,
  MagnifyingGlass,
} from "@phosphor-icons/react"

interface NavItem {
  id: string
  label: string
  icon: React.ReactNode
  active?: boolean
}

const NAV_ICON_SIZE = 20
const NAV_ICON_WEIGHT = "regular" as const

const MAIN_NAV: NavItem[] = [
  { id: "home", label: "Home", icon: <House size={NAV_ICON_SIZE} weight={NAV_ICON_WEIGHT} /> },
  { id: "market", label: "Market", icon: <ChartLineUp size={NAV_ICON_SIZE} weight={NAV_ICON_WEIGHT} /> },
  { id: "research", label: "Research", icon: <Microscope size={NAV_ICON_SIZE} weight={NAV_ICON_WEIGHT} /> },
  { id: "data", label: "Data", icon: <Database size={NAV_ICON_SIZE} weight={NAV_ICON_WEIGHT} /> },
  { id: "predictions", label: "Predictions", icon: <Target size={NAV_ICON_SIZE} weight={NAV_ICON_WEIGHT} /> },
  { id: "canvas", label: "Canvas", icon: <Polygon size={NAV_ICON_SIZE} weight={NAV_ICON_WEIGHT} />, active: true },
]

export function AppSidebar(): JSX.Element {
  return (
    <aside className="v1-sidebar" style={{ width: 72 }}>
      <div className="v1-sidebar-top">
        <ProLogo />
        <div className="flex flex-col items-center gap-1.5 mt-2">
          {MAIN_NAV.map((item) => (
            <NavTab key={item.id} item={item} />
          ))}
        </div>
      </div>
      <div className="mt-auto flex flex-col items-center gap-1.5 pb-1">
        <NavTab item={{ id: "search", label: "Search", icon: <MagnifyingGlass size={NAV_ICON_SIZE} weight={NAV_ICON_WEIGHT} /> }} />
        <AvatarStub />
      </div>
    </aside>
  )
}

function NavTab({ item }: { item: NavItem }): JSX.Element {
  return (
    <button
      title={item.label}
      aria-label={item.label}
      className={`v1-nav-tab${item.active ? " active" : ""}`}
    >
      <div className={`w-6 h-6 flex items-center justify-center ${item.active ? "" : "opacity-60"}`}>
        {item.icon}
      </div>
    </button>
  )
}

function ProLogo(): JSX.Element {
  return (
    <div className="w-12 h-12 flex items-center justify-center">
      <div className="w-7 h-7 rounded-md bg-gradient-to-br from-white/90 to-white/40 flex items-center justify-center">
        <div className="w-3 h-3 rounded-sm bg-black" />
      </div>
    </div>
  )
}

function AvatarStub(): JSX.Element {
  return (
    <button
      title="Account"
      className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500/60 to-purple-500/60 border border-white/20 flex items-center justify-center text-[11px] font-semibold text-white/90"
    >
      NA
    </button>
  )
}
