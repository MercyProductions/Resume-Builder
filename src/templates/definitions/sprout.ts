import type { TemplateDefinition } from '@/types'
import { FONT_PAIRINGS } from '@/data/fontPairings'

export const sprout: TemplateDefinition = {
  id: 'sprout',
  name: 'Sprout',
  tagline: 'Built for a first resume, not a shorter one',
  engine: 'single',
  fontPairing: FONT_PAIRINGS['nunito-inter']!,
  altFontPairings: ['inter-inter', 'space-grotesk-inter'],
  defaultAccentId: 'forest',
  atsScore: 5,
  atsNotes: [
    'Single column with generous spacing — parses cleanly.',
    'Education-first order suits students without extensive work history.',
  ],
  bestFor: ['student', 'entry-level'],
  bestUse: ['online-application', 'print'],
  defaultSectionOrder: [
    'summary',
    'education',
    'skills',
    'projects',
    'experience',
    'certifications',
    'awards',
    'volunteer',
    'references',
  ],
  headerStyle: 'centered',
  skillStyle: 'grouped-columns',
  creativeSupport: {
    conservative: { accentUsage: 'lines', divider: 'hairline', headerScale: 1, showAccentGlyphs: false },
    balanced: { accentUsage: 'headings', divider: 'hairline', headerScale: 1.15, showAccentGlyphs: true },
    bold: { accentUsage: 'blocks', divider: 'accent-bar', headerScale: 1.3, showAccentGlyphs: true },
  },
  spacing: { pagePaddingIn: 0.7, sectionGap: 22, itemGap: 11, lineHeight: 1.45 },
}
