import { useState } from 'react'
import type { JobType, Profile, SectionConfig, SectionKind } from '@/types'
import { SectionListEditor } from '@/components/editor/SectionListEditor'
import { BuilderSectionEditor } from './BuilderSectionEditor'

interface ContentPanelProps {
  content: Profile
  sections: SectionConfig[]
  activeKind?: SectionKind | null
  onActiveKindChange?: (kind: SectionKind) => void
  onSectionsChange: (sections: SectionConfig[]) => void
  onContentChange: (content: Profile) => void
  jobType?: JobType
}

export function ContentPanel({
  content,
  sections,
  activeKind,
  onActiveKindChange,
  onSectionsChange,
  onContentChange,
  jobType,
}: ContentPanelProps) {
  const [internalActiveKind, setInternalActiveKind] = useState<SectionKind | null>(
    sections[0]?.kind ?? null,
  )
  const selectedKind = activeKind ?? internalActiveKind

  function selectKind(kind: SectionKind) {
    setInternalActiveKind(kind)
    onActiveKindChange?.(kind)
  }

  return (
    <div className="flex flex-col gap-4">
      <SectionListEditor
        sections={sections}
        content={content}
        onChange={onSectionsChange}
        activeKind={selectedKind}
        onSelectSection={selectKind}
      />
      {selectedKind && (
        <div className="rounded-xl border border-app-border bg-app-surface p-4">
          <BuilderSectionEditor
            kind={selectedKind}
            content={content}
            jobType={jobType}
            onChange={onContentChange}
          />
        </div>
      )}
    </div>
  )
}
