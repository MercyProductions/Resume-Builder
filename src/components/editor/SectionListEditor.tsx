import { Eye, EyeOff } from 'lucide-react'
import type { Profile, SectionConfig, SectionKind } from '@/types'
import { SortableList } from './SortableList'
import { sectionTitle } from '@/templates/sections/sectionTitles'

interface SectionListEditorProps {
  sections: SectionConfig[]
  content: Profile
  onChange: (sections: SectionConfig[]) => void
  activeKind: SectionKind | null
  onSelectSection: (kind: SectionKind) => void
}

const DETAIL_LEVELS: SectionConfig['detailLevel'][] = ['brief', 'standard', 'full']

export function SectionListEditor({
  sections,
  content,
  onChange,
  activeKind,
  onSelectSection,
}: SectionListEditorProps) {
  const itemsWithId = sections.map((s) => ({ ...s, id: s.kind }))

  function updateSection(kind: SectionKind, patch: Partial<SectionConfig>) {
    onChange(sections.map((s) => (s.kind === kind ? { ...s, ...patch } : s)))
  }

  return (
    <SortableList
      items={itemsWithId}
      onChange={onChange}
      removable={false}
      emptyLabel="No sections yet."
      renderItem={(section) => (
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectSection(section.kind)}
            className={`text-left text-sm font-medium ${
              activeKind === section.kind ? 'text-app-accent' : 'text-app-ink'
            }`}
          >
            {sectionTitle(section.kind, content)}
          </button>
          <div className="flex items-center gap-2">
            <select
              value={section.detailLevel}
              onChange={(e) =>
                updateSection(section.kind, {
                  detailLevel: e.target.value as SectionConfig['detailLevel'],
                })
              }
              className="rounded-md border border-app-border px-1.5 py-1 text-xs text-app-ink-muted"
            >
              {DETAIL_LEVELS.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => updateSection(section.kind, { visible: !section.visible })}
              aria-label={section.visible ? 'Hide section' : 'Show section'}
              title={section.visible ? 'Hide section' : 'Show section'}
              className="text-app-ink-muted hover:text-app-ink"
            >
              {section.visible ? <Eye size={16} /> : <EyeOff size={16} />}
            </button>
          </div>
        </div>
      )}
    />
  )
}
