import { useState } from 'react'
import type { ExperienceItem, JobType } from '@/types'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { TagInput } from '@/components/ui/TagInput'
import { MonthField } from './MonthField'
import { BulletListEditor } from './BulletListEditor'
import { SortableList } from './SortableList'
import { newId } from '@/lib/utils/ids'

interface ExperienceEditorProps {
  items: ExperienceItem[]
  jobType?: JobType
  onChange: (items: ExperienceItem[]) => void
}

export function ExperienceEditor({ items, jobType, onChange }: ExperienceEditorProps) {
  function updateItem(id: string, patch: Partial<ExperienceItem>) {
    onChange(items.map((i) => (i.id === id ? { ...i, ...patch } : i)))
  }

  return (
    <SortableList
      items={items}
      onChange={onChange}
      addLabel="Add work experience"
      emptyLabel="No work experience yet."
      onAdd={() =>
        onChange([
          ...items,
          {
            id: newId(),
            company: '',
            title: '',
            location: '',
            startDate: '',
            endDate: null,
            current: false,
            bullets: [],
            skillsUsed: [],
            notes: '',
          },
        ])
      }
      renderItem={(item) => (
        <ExperienceFields item={item} jobType={jobType} onChange={(patch) => updateItem(item.id, patch)} />
      )}
    />
  )
}

function ExperienceFields({
  item,
  jobType,
  onChange,
}: {
  item: ExperienceItem
  jobType?: JobType
  onChange: (patch: Partial<ExperienceItem>) => void
}) {
  const [notesOpen, setNotesOpen] = useState(item.notes.trim() !== '')

  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Company">
          <Input
            value={item.company}
            onChange={(e) => onChange({ company: e.target.value })}
            placeholder="Riverside Long-Term Care"
          />
        </Field>
        <Field label="Job title">
          <Input
            value={item.title}
            onChange={(e) => onChange({ title: e.target.value })}
            placeholder="Certified Nursing Assistant"
          />
        </Field>
        <Field label="Location" className="sm:col-span-2">
          <Input
            value={item.location}
            onChange={(e) => onChange({ location: e.target.value })}
            placeholder="Columbus, OH"
          />
        </Field>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <MonthField
          label="Start date"
          value={item.startDate || null}
          onChange={(v) => onChange({ startDate: v ?? '' })}
        />
        <MonthField
          label="End date"
          value={item.endDate}
          onChange={(v) => onChange({ endDate: v })}
          disabled={item.current}
        />
      </div>
      <label className="flex items-center gap-2 text-sm text-app-ink">
        <input
          type="checkbox"
          checked={item.current}
          onChange={(e) =>
            onChange({ current: e.target.checked, endDate: e.target.checked ? null : item.endDate })
          }
          className="h-4 w-4 rounded border-app-border text-app-accent focus:ring-app-accent"
        />
        I currently work here
      </label>

      <Field label="Bullet points">
        <BulletListEditor
          bullets={item.bullets}
          jobType={jobType}
          onChange={(bullets) => onChange({ bullets })}
        />
      </Field>

      <Field label="Skills used" hint="Feeds the job-description tailor's keyword matching.">
        <TagInput
          tags={item.skillsUsed}
          onChange={(skillsUsed) => onChange({ skillsUsed })}
          placeholder="Add a skill and press Enter"
        />
      </Field>

      <div>
        <button
          type="button"
          onClick={() => setNotesOpen((o) => !o)}
          className="text-xs font-medium text-app-ink-muted hover:text-app-ink"
        >
          {notesOpen ? '− Hide private notes' : '+ Add private notes'}
        </button>
        {notesOpen && (
          <Field label="Notes" hint="Private — never shown on the resume." className="mt-2">
            <Textarea
              rows={2}
              value={item.notes}
              onChange={(e) => onChange({ notes: e.target.value })}
            />
          </Field>
        )}
      </div>
    </div>
  )
}
