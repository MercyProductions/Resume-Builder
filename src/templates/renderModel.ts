import type { Profile, Resume, SectionConfig, SectionKind, TemplateDefinition } from '@/types'
import { getAccent } from '@/data/accentPalettes'
import { getFontPairing } from '@/data/fontPairings'

const STANDARD_SECTION_KINDS: SectionKind[] = [
  'summary',
  'experience',
  'education',
  'certifications',
  'skills',
  'projects',
  'awards',
  'volunteer',
  'references',
]

export function isSectionEmpty(content: Profile, kind: SectionKind): boolean {
  if (kind === 'summary') return content.summary.trim() === ''
  if (kind === 'experience') return content.experience.length === 0
  if (kind === 'education') return content.education.length === 0
  if (kind === 'certifications') return content.certifications.length === 0
  if (kind === 'skills') return content.skills.length === 0
  if (kind === 'projects') return content.projects.length === 0
  if (kind === 'awards') return content.awards.length === 0
  if (kind === 'volunteer') return content.volunteer.length === 0
  if (kind === 'references') return content.referencesStatement.trim() === ''
  if (kind.startsWith('custom:')) {
    const id = kind.slice('custom:'.length)
    const section = content.customSections.find((s) => s.id === id)
    return !section || section.items.length === 0
  }
  return true
}

/**
 * Ensures Resume.sections has exactly one entry per section that exists in `content`
 * (docs/DATA_MODEL.md § Rules that keep this model healthy). Appends configs for new
 * sections (visible by default if non-empty) and drops configs for deleted custom sections.
 * Order and visibility of existing entries are preserved untouched.
 */
export function reconcileSections(resume: Resume): SectionConfig[] {
  const customKinds: SectionKind[] = resume.content.customSections.map(
    (s) => `custom:${s.id}` as SectionKind,
  )
  const allKinds = new Set<SectionKind>([...STANDARD_SECTION_KINDS, ...customKinds])

  const kept = resume.sections.filter((s) => allKinds.has(s.kind))
  const keptKinds = new Set(kept.map((s) => s.kind))
  const added: SectionConfig[] = [...allKinds]
    .filter((kind) => !keptKinds.has(kind))
    .map((kind) => ({
      kind,
      visible: !isSectionEmpty(resume.content, kind),
      detailLevel: 'standard' as const,
    }))

  return [...kept, ...added]
}

const DENSITY_MULTIPLIER: Record<Resume['design']['density'], number> = {
  compact: 0.85,
  normal: 1,
  roomy: 1.15,
}

export interface ResolvedTheme {
  fontHeading: string
  fontBody: string
  headingWeight: number
  accent: string
  accentSoft: string
  pagePaddingIn: number
  sectionGap: number
  itemGap: number
  lineHeight: number
  nameScale: number
  accentUsage: TemplateDefinition['creativeSupport']['balanced']['accentUsage']
  divider: TemplateDefinition['creativeSupport']['balanced']['divider']
  showAccentGlyphs: boolean
}

export interface RenderModel {
  content: Profile
  dateFormat: Resume['design']['dateFormat']
  orderedSections: SectionConfig[]
  theme: ResolvedTheme
  template: TemplateDefinition
}

/**
 * Builds the pure view model templates render from — the only thing template components
 * ever see. Never pass a raw Resume into templates/ (docs/ARCHITECTURE.md § Component
 * conventions): this keeps the Builder preview and the print route trivially identical.
 */
export function buildRenderModel(resume: Resume, template: TemplateDefinition): RenderModel {
  const sections = reconcileSections(resume)
  const orderedSections = sections.filter(
    (s) => s.visible && !isSectionEmpty(resume.content, s.kind),
  )

  const accent = getAccent(resume.design.accentId)
  const fontPairing = resume.design.fontPairingId
    ? getFontPairing(resume.design.fontPairingId, template.fontPairing)
    : template.fontPairing
  const creative = template.creativeSupport[resume.design.creativeLevel]
  const densityMul = DENSITY_MULTIPLIER[resume.design.density]

  const theme: ResolvedTheme = {
    fontHeading: fontPairing.heading,
    fontBody: fontPairing.body,
    headingWeight: fontPairing.headingWeight,
    accent: accent.accent,
    accentSoft: accent.accentSoft,
    pagePaddingIn: template.spacing.pagePaddingIn,
    sectionGap: template.spacing.sectionGap * densityMul,
    itemGap: template.spacing.itemGap * densityMul,
    lineHeight: template.spacing.lineHeight,
    nameScale: creative.headerScale,
    accentUsage: creative.accentUsage,
    divider: creative.divider,
    showAccentGlyphs: creative.showAccentGlyphs,
  }

  return {
    content: resume.content,
    dateFormat: resume.design.dateFormat,
    orderedSections,
    theme,
    template,
  }
}
