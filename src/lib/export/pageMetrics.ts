import type { Resume } from '@/types'

/** Page geometry in px @ 96dpi. The single source of page truth (docs/EXPORT.md). */
export const PAGE = {
  letter: { w: 816, h: 1056 },
  a4: { w: 794, h: 1123 },
} as const

export type PaperSize = keyof typeof PAGE

export function computePageCount(contentHeightPx: number, paperSize: PaperSize): number {
  const pageH = PAGE[paperSize].h
  return Math.max(1, Math.ceil(contentHeightPx / pageH))
}

export function estimateResumeContentHeight(resume: Resume): number {
  const visible = resume.sections.filter((section) => section.visible)
  const content = resume.content
  let units = 210

  if (content.summary.trim()) units += 85
  units += content.experience.reduce((sum, item) => sum + 62 + item.bullets.length * 28, 0)
  units += content.education.reduce((sum, item) => sum + 48 + item.highlights.length * 24, 0)
  units += content.certifications.length * 42
  units += content.skills.reduce((sum, group) => sum + 22 + group.skills.length * 10, 0)
  units += content.projects.reduce((sum, item) => sum + 52 + item.bullets.length * 24, 0)
  units += content.awards.length * 42
  units += content.volunteer.reduce((sum, item) => sum + 48 + item.bullets.length * 24, 0)
  units += content.referencesStatement.trim() ? 36 : 0
  units += content.customSections.reduce(
    (sum, section) =>
      sum + section.items.reduce((itemSum, item) => itemSum + 42 + item.bullets.length * 24, 0),
    0,
  )

  const hiddenAdjustment = Math.max(0, 9 - visible.length) * -18
  const densityMultiplier =
    resume.design.density === 'compact' ? 0.88 : resume.design.density === 'roomy' ? 1.12 : 1
  return Math.max(240, (units + hiddenAdjustment) * densityMultiplier)
}

export function estimateResumePageCount(resume: Resume, paperSize: PaperSize): number {
  return computePageCount(estimateResumeContentHeight(resume), paperSize)
}
