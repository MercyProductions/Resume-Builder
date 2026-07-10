import type { ProjectItem } from '@/types'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'
import { TagInput } from '@/components/ui/TagInput'
import { MonthField } from './MonthField'
import { BulletListEditor } from './BulletListEditor'
import { SortableList } from './SortableList'
import { newId } from '@/lib/utils/ids'

interface ProjectsEditorProps {
  items: ProjectItem[]
  onChange: (items: ProjectItem[]) => void
}

export function ProjectsEditor({ items, onChange }: ProjectsEditorProps) {
  function updateItem(id: string, patch: Partial<ProjectItem>) {
    onChange(items.map((i) => (i.id === id ? { ...i, ...patch } : i)))
  }

  return (
    <SortableList
      items={items}
      onChange={onChange}
      addLabel="Add project"
      emptyLabel="No projects added yet."
      onAdd={() =>
        onChange([
          ...items,
          {
            id: newId(),
            name: '',
            role: '',
            url: '',
            startDate: null,
            endDate: null,
            bullets: [],
            technologies: [],
          },
        ])
      }
      renderItem={(item) => (
        <div className="flex flex-col gap-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Project name">
              <Input
                value={item.name}
                onChange={(e) => updateItem(item.id, { name: e.target.value })}
                placeholder="Fall-Risk Screening Initiative"
              />
            </Field>
            <Field label="Your role">
              <Input
                value={item.role}
                onChange={(e) => updateItem(item.id, { role: e.target.value })}
                placeholder="Student Lead"
              />
            </Field>
            <Field label="URL" hint="Optional." className="sm:col-span-2">
              <Input
                value={item.url}
                onChange={(e) => updateItem(item.id, { url: e.target.value })}
                placeholder="https://..."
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
          <Field label="Technologies" hint="Optional.">
            <TagInput
              tags={item.technologies}
              onChange={(technologies) => updateItem(item.id, { technologies })}
            />
          </Field>
        </div>
      )}
    />
  )
}
