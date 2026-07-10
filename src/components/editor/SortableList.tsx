import {
  DndContext,
  type DragEndEvent,
  closestCenter,
  PointerSensor,
  KeyboardSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
  sortableKeyboardCoordinates,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Trash2 } from 'lucide-react'
import type { ReactNode } from 'react'
import { IconButton } from '@/components/ui/IconButton'

interface SortableListProps<T extends { id: string }> {
  items: T[]
  onChange: (items: T[]) => void
  renderItem: (item: T, index: number) => ReactNode
  /** Omit to hide the "+ add" affordance — for fixed-membership lists like the section order editor. */
  onAdd?: () => void
  addLabel?: string
  emptyLabel: string
  /** Omit to hide the per-item remove button — for lists where membership isn't user-editable. */
  removable?: boolean
}

export function SortableList<T extends { id: string }>({
  items,
  onChange,
  renderItem,
  onAdd,
  addLabel,
  emptyLabel,
  removable = true,
}: SortableListProps<T>) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const oldIndex = items.findIndex((i) => i.id === active.id)
    const newIndex = items.findIndex((i) => i.id === over.id)
    if (oldIndex === -1 || newIndex === -1) return
    onChange(arrayMove(items, oldIndex, newIndex))
  }

  function removeItem(id: string) {
    onChange(items.filter((i) => i.id !== id))
  }

  return (
    <div>
      {items.length === 0 && (
        <p className="rounded-lg border border-dashed border-app-border px-4 py-6 text-center text-sm text-app-ink-muted">
          {emptyLabel}
        </p>
      )}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items.map((i) => i.id)} strategy={verticalListSortingStrategy}>
          <div className="flex flex-col gap-3">
            {items.map((item, index) => (
              <SortableItemShell
                key={item.id}
                id={item.id}
                onRemove={removable ? () => removeItem(item.id) : undefined}
              >
                {renderItem(item, index)}
              </SortableItemShell>
            ))}
          </div>
        </SortableContext>
      </DndContext>
      {onAdd && (
        <button
          type="button"
          onClick={onAdd}
          className="mt-3 text-sm font-medium text-app-accent hover:underline"
        >
          + {addLabel}
        </button>
      )}
    </div>
  )
}

function SortableItemShell({
  id,
  children,
  onRemove,
}: {
  id: string
  children: ReactNode
  onRemove?: () => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id,
  })
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }
  return (
    <div
      ref={setNodeRef}
      style={style}
      className="sortable-item-shell flex gap-2 rounded-xl border border-app-border bg-app-surface p-4"
    >
      <button
        type="button"
        {...attributes}
        {...listeners}
        className="mt-1 h-fit cursor-grab text-app-ink-muted hover:text-app-ink active:cursor-grabbing"
        aria-label="Reorder"
        title="Reorder"
      >
        <GripVertical size={16} />
      </button>
      <div className="min-w-0 flex-1">{children}</div>
      {onRemove && (
        <IconButton label="Remove" variant="danger" onClick={onRemove}>
          <Trash2 size={16} />
        </IconButton>
      )}
    </div>
  )
}
