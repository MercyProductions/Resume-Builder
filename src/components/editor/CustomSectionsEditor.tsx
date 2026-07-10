import type { CustomSection, CustomSectionItem } from '@/types'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { BulletListEditor } from './BulletListEditor'
import { SortableList } from './SortableList'
import { newId } from '@/lib/utils/ids'

interface CustomSectionsEditorProps {
  sections: CustomSection[]
  onChange: (sections: CustomSection[]) => void
}

export function CustomSectionsEditor({ sections, onChange }: CustomSectionsEditorProps) {
  function updateSection(id: string, patch: Partial<CustomSection>) {
    onChange(sections.map((s) => (s.id === id ? { ...s, ...patch } : s)))
  }

  return (
    <SortableList
      items={sections}
      onChange={onChange}
      addLabel="Add custom section"
      emptyLabel="No custom sections yet."
      onAdd={() => onChange([...sections, { id: newId(), title: '', items: [] }])}
      renderItem={(section) => (
        <div className="flex flex-col gap-3">
          <Field label="Section title">
            <Input
              value={section.title}
              onChange={(e) => updateSection(section.id, { title: e.target.value })}
              placeholder="Publications"
            />
          </Field>
          <Field label="Items">
            <SortableList
              items={section.items}
              onChange={(items) => updateSection(section.id, { items })}
              addLabel="Add item"
              emptyLabel="No items yet."
              onAdd={() =>
                updateSection(section.id, {
                  items: [...section.items, { id: newId(), heading: '', body: '', bullets: [] }],
                })
              }
              renderItem={(item) => (
                <CustomItemFields
                  item={item}
                  onChange={(patch) =>
                    updateSection(section.id, {
                      items: section.items.map((i) => (i.id === item.id ? { ...i, ...patch } : i)),
                    })
                  }
                />
              )}
            />
          </Field>
        </div>
      )}
    />
  )
}

function CustomItemFields({
  item,
  onChange,
}: {
  item: CustomSectionItem
  onChange: (patch: Partial<CustomSectionItem>) => void
}) {
  return (
    <div className="flex flex-col gap-2">
      <Field label="Heading" hint="Optional bold lead-in.">
        <Input value={item.heading} onChange={(e) => onChange({ heading: e.target.value })} />
      </Field>
      <Field label="Body" hint="Optional paragraph.">
        <Textarea rows={2} value={item.body} onChange={(e) => onChange({ body: e.target.value })} />
      </Field>
      <Field label="Bullets" hint="Optional bullet list.">
        <BulletListEditor bullets={item.bullets} onChange={(bullets) => onChange({ bullets })} />
      </Field>
    </div>
  )
}
