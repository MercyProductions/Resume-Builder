import type { AwardItem } from '@/types'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { MonthField } from './MonthField'
import { SortableList } from './SortableList'
import { newId } from '@/lib/utils/ids'

interface AwardsEditorProps {
  items: AwardItem[]
  onChange: (items: AwardItem[]) => void
}

export function AwardsEditor({ items, onChange }: AwardsEditorProps) {
  function updateItem(id: string, patch: Partial<AwardItem>) {
    onChange(items.map((i) => (i.id === id ? { ...i, ...patch } : i)))
  }

  return (
    <SortableList
      items={items}
      onChange={onChange}
      addLabel="Add award"
      emptyLabel="No awards added yet."
      onAdd={() => onChange([...items, { id: newId(), title: '', issuer: '', date: null, description: '' }])}
      renderItem={(item) => (
        <div className="flex flex-col gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Award title">
              <Input
                value={item.title}
                onChange={(e) => updateItem(item.id, { title: e.target.value })}
                placeholder="CNA of the Quarter"
              />
            </Field>
            <Field label="Issuer">
              <Input
                value={item.issuer}
                onChange={(e) => updateItem(item.id, { issuer: e.target.value })}
                placeholder="Riverside Long-Term Care"
              />
            </Field>
          </div>
          <MonthField
            label="Date"
            value={item.date}
            onChange={(v) => updateItem(item.id, { date: v })}
            className="sm:w-1/2"
          />
          <Field label="Description" hint="Optional.">
            <Textarea
              rows={2}
              value={item.description}
              onChange={(e) => updateItem(item.id, { description: e.target.value })}
            />
          </Field>
        </div>
      )}
    />
  )
}
