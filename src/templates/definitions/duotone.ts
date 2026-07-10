import type { TemplateDefinition } from '@/types'
import { FONT_PAIRINGS } from '@/data/fontPairings'

export const duotone: TemplateDefinition = {
  id: 'duotone',
  name: 'Duotone',
  tagline: 'A premium two-column read for human reviewers',
  engine: 'sidebar',
  fontPairing: FONT_PAIRINGS['libre-franklin-inter']!,
  altFontPairings: ['inter-inter', 'fraunces-libre'],
  defaultAccentId: 'plum',
  atsScore: 3,
  atsNotes: [
    'Two-column body can scramble order in older ATS systems.',
    'Rail content is still text, not imagery.',
    'Best for networking, referrals, and print follow-ups.',
  ],
  bestFor: ['business', 'customer-service', 'management'],
  bestUse: ['networking', 'print'],
  defaultSectionOrder: [
    'summary',
    'skills',
    'experience',
    'certifications',
    'education',
    'awards',
    'projects',
    'volunteer',
    'references',
  ],
  headerStyle: 'banner',
  skillStyle: 'rail-list',
  creativeSupport: {
    conservative: { accentUsage: 'lines', divider: 'hairline', headerScale: 1, showAccentGlyphs: false },
    balanced: { accentUsage: 'headings', divider: 'thick', headerScale: 1.1, showAccentGlyphs: true },
    bold: { accentUsage: 'blocks', divider: 'accent-bar', headerScale: 1.22, showAccentGlyphs: true },
  },
  spacing: { pagePaddingIn: 0.58, sectionGap: 20, itemGap: 9, lineHeight: 1.38 },
}
