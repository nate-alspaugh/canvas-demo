import { NoteBlank, TextAa, Trash, ArrowCounterClockwise, ArrowClockwise } from "@phosphor-icons/react"

interface ToolbarProps {
  onAddSticky: () => void
  onAddText: () => void
  onDelete: () => void
  onUndo: () => void
  onRedo: () => void
  canUndo: boolean
  canRedo: boolean
  hasSelection: boolean
}

export function Toolbar(props: ToolbarProps): JSX.Element {
  return (
    <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 rounded-full border border-white/10 bg-black/60 backdrop-blur-xl px-1.5 py-1.5 shadow-lg">
      <IconButton onClick={props.onAddSticky} title="Sticky note (S)" ariaLabel="Add sticky">
        <NoteBlank size={16} weight="regular" />
      </IconButton>
      <IconButton onClick={props.onAddText} title="Text (T)" ariaLabel="Add text">
        <TextAa size={16} weight="regular" />
      </IconButton>
      <Divider />
      <IconButton onClick={props.onUndo} disabled={!props.canUndo} title="Undo (⌘Z)" ariaLabel="Undo">
        <ArrowCounterClockwise size={16} weight="regular" />
      </IconButton>
      <IconButton onClick={props.onRedo} disabled={!props.canRedo} title="Redo (⌘⇧Z)" ariaLabel="Redo">
        <ArrowClockwise size={16} weight="regular" />
      </IconButton>
      <Divider />
      <IconButton onClick={props.onDelete} disabled={!props.hasSelection} title="Delete (⌫)" ariaLabel="Delete" danger>
        <Trash size={16} weight="regular" />
      </IconButton>
    </div>
  )
}

function Divider(): JSX.Element {
  return <div className="h-5 w-px bg-white/10 mx-0.5" />
}

function IconButton({
  children,
  onClick,
  disabled,
  title,
  ariaLabel,
  danger,
}: {
  children: React.ReactNode
  onClick: () => void
  disabled?: boolean
  title: string
  ariaLabel: string
  danger?: boolean
}): JSX.Element {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      aria-label={ariaLabel}
      className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
        disabled
          ? "text-white/20 cursor-not-allowed"
          : danger
          ? "text-white/70 hover:bg-red-500/20 hover:text-red-300"
          : "text-white/70 hover:bg-white/10 hover:text-white"
      }`}
    >
      {children}
    </button>
  )
}
