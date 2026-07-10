import type { EducationItem } from '@/types'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'
import { MonthField } from './MonthField'
import { BulletListEditor } from './BulletListEditor'
import { SortableList } from './SortableList'
import { newId } from '@/lib/utils/ids'

interface EducationEditorProps {
  items: EducationItem[]
  onChange: (items: EducationItem[]) => void
}

export function EducationEditor({ items, onChange }: EducationEditorProps) {
  function updateItem(id: string, patch: Partial<EducationItem>) {
    onChange(items.map((i) => (i.id === id ? { ...i, ...patch } : i)))
  }

  return (
    <SortableList
      items={items}
      onChange={onChange}
      addLabel="Add education"
      emptyLabel="No education added yet."
      onAdd={() =>
        onChange([
          ...items,
          {
            id: newId(),
            school: '',
            degree: '',
            location: '',
            startDate: null,
            endDate: null,
            gpa: '',
            highlights: [],
          },
        ])
      }
      renderItem={(item) => (
        <div className="flex flex-col gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="School">
              <Input
                value={item.school}
                onChange={(e) => updateItem(item.id, { school: e.target.value })}
                placeholder="Columbus State Community College"
              />
            </Field>
            <Field label="Degree / Program">
              <Input
                value={item.degree}
                onChange={(e) => updateItem(item.id, { degree: e.target.value })}
                placeholder="BSN, Nursing"
              />
            </Field>
            <Field label="Location">
              <Input
                value={item.location}
                onChange={(e) => updateItem(item.id, { location: e.target.value })}
                placeholder="Columbus, OH"
              />
            </Field>
            <Field label="GPA" hint="Leave blank to hide.">
              <Input
                value={item.gpa}
                onChange={(e) => updateItem(item.id, { gpa: e.target.value })}
                placeholder="3.7"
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
          <Field label="Highlights" hint="Honors, coursework, activities.">
            <BulletListEditor
              bullets={item.highlights}
              onChange={(highlights) => updateItem(item.id, { highlights })}
              addLabel="Add highlight"
              placeholder="Dean's List, Fall 2023"
            />
          </Field>
        </div>
      )}
    />
  )
}
