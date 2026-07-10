import { Maximize2, Minus, Plus } from 'lucide-react'
import { IconButton } from '@/components/ui/IconButton'

interface ZoomControlsProps {
  zoom: number
  onZoomChange: (zoom: number) => void
  onFitWidth: () => void
}

const STEP = 0.1
const MIN = 0.4
const MAX = 1.5

export function ZoomControls({ zoom, onZoomChange, onFitWidth }: ZoomControlsProps) {
  return (
    <div className="flex items-center gap-1">
      <IconButton label="Fit width" onClick={onFitWidth}>
        <Maximize2 size={14} />
      </IconButton>
      <IconButton
        label="Zoom out"
        onClick={() => onZoomChange(Math.max(MIN, Math.round((zoom - STEP) * 100) / 100))}
        disabled={zoom <= MIN}
      >
        <Minus size={14} />
      </IconButton>
      <button
        type="button"
        onClick={() => onZoomChange(1)}
        title="Reset zoom"
        className="w-12 text-center text-xs font-medium text-app-ink-muted hover:text-app-ink"
      >
        {Math.round(zoom * 100)}%
      </button>
      <IconButton
        label="Zoom in"
        onClick={() => onZoomChange(Math.min(MAX, Math.round((zoom + STEP) * 100) / 100))}
        disabled={zoom >= MAX}
      >
        <Plus size={14} />
      </IconButton>
    </div>
  )
}
