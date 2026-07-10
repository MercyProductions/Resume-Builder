import type { VolunteerItem } from '@/types'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'
import { MonthField } from './MonthField'
import { BulletListEditor } from './BulletListEditor'
import { SortableList } from './SortableList'
import { newId } from '@/lib/utils/ids'

interface VolunteerEditorProps {
  items: VolunteerItem[]
  onChange: (items: VolunteerItem[]) => void
}

export function VolunteerEditor({ items, onChange }: VolunteerEditorProps) {
  function updateItem(id: string, patch: Partial<VolunteerItem>) {
    onChange(items.map((i) => (i.id === id ? { ...i, ...patch } : i)))
  }

  return (
    <SortableList
      items={items}
      onChange={onChange}
      addLabel="Add volunteer experience"
      emptyLabel="No volunteer experience added yet."
      onAdd={() =>
        onChange([
          ...items,
          { id: newId(), organization: '', role: '', startDate: null, endDate: null, bullets: [] },
        ])
      }
      renderItem={(item) => (
        <div className="flex flex-col gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Organization">
              <Input
                value={item.organization}
                onChange={(e) => updateItem(item.id, { organization: e.target.value })}
                placeholder="Columbus Free Clinic"
              />
            </Field>
            <Field label="Role">
              <Input
                value={item.role}
                onChange={(e) => updateItem(item.id, { role: e.target.value })}
                placeholder="Volunteer Vitals Technician"
              />
            </Field>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <MonthField
              label="Start date"
              value={item.startDate}
              onChange={(v) => updateItem(item.id, { startDate: v })}
            />
            <MonthField
              label="End date"
              value={item.endDate}
              onChange={(v) => updateItem(item.id, { endDate: v })}
            />
          </div>
          <Field label="Bullet points">
            <BulletListEditor
              bullets={item.bullets}
              onChange={(bullets) => updateItem(item.id, { bullets })}
            />
          </Field>
        </div>
      )}
    />
  )
}
