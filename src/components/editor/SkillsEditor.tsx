import type { SkillGroup } from '@/types'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'
import { TagInput } from '@/components/ui/TagInput'
import { SortableList } from './SortableList'
import { newId } from '@/lib/utils/ids'

interface SkillsEditorProps {
  groups: SkillGroup[]
  onChange: (groups: SkillGroup[]) => void
}

export function SkillsEditor({ groups, onChange }: SkillsEditorProps) {
  function updateGroup(id: string, patch: Partial<SkillGroup>) {
    onChange(groups.map((g) => (g.id === id ? { ...g, ...patch } : g)))
  }

  return (
    <SortableList
      items={groups}
      onChange={onChange}
      addLabel="Add skill group"
      emptyLabel="No skill groups yet."
      onAdd={() => onChange([...groups, { id: newId(), label: '', skills: [] }])}
      renderItem={(group) => (
        <div className="flex flex-col gap-3">
          <Field label="Group label" hint='e.g. "Clinical Skills", "Tools", "Languages"'>
            <Input
              value={group.label}
              onChange={(e) => updateGroup(group.id, { label: e.target.value })}
              placeholder="Clinical Skills"
            />
          </Field>
          <Field label="Skills">
            <TagInput
              tags={group.skills}
              onChange={(skills) => updateGroup(group.id, { skills })}
            />
          </Field>
        </div>
      )}
    />
  )
}
