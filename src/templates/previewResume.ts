import type { JobType, Profile, Resume, TemplateDefinition } from '@/types'
import { DEFAULT_SECTION_ORDERS } from '@/data/sectionOrders'
import { reconcileSections } from './renderModel'

/**
 * Builds a throwaway, unsaved Resume for rendering purposes only — gallery thumbnails and
 * the wizard's live try-on. Not persisted; the wizard clones a real Resume (fresh id and
 * timestamps) once the user commits.
 */
export function buildPreviewResume(
  profile: Profile,
  template: TemplateDefinition,
  jobType: JobType,
  creativeLevel: Resume['design']['creativeLevel'] = 'balanced',
): Resume {
  const order = DEFAULT_SECTION_ORDERS[jobType] ?? template.defaultSectionOrder
  const base: Resume = {
    id: 'preview',
    name: 'Preview',
    createdAt: 0,
    updatedAt: 0,
    jobType,
    content: profile,
    sections: order.map((kind) => ({ kind, visible: true, detailLevel: 'standard' as const })),
    design: {
      templateId: template.id,
      accentId: template.defaultAccentId,
      fontPairingId: null,
      creativeLevel,
      density: 'normal',
      dateFormat: 'MMM YYYY',
      pageLimit: null,
    },
    tailoring: null,
    dismissedFindings: [],
  }
  return { ...base, sections: reconcileSections(base) }
}
