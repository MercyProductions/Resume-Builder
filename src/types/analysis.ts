import type { Id, Resume, SectionKind } from './resume'

export interface Finding {
  ruleId: string // stable — used for dismissedFindings
  severity: 'error' | 'warning' | 'tip'
  section: SectionKind | 'general'
  itemId?: Id // deep-link: clicking a finding scrolls to + highlights the item
  message: string // what's wrong, plainly
  suggestion: string // what to do about it
  autoFix?: (resume: Resume) => Partial<Resume> // only for mechanical fixes (e.g. reorder)
}
