import type { TemplateDefinition } from '@/types'
import { FONT_PAIRINGS } from '@/data/fontPairings'

export const chronicle: TemplateDefinition = {
  id: 'chronicle',
  name: 'Chronicle',
  tagline: 'A measured timeline for steady progression',
  engine: 'timeline',
  fontPairing: FONT_PAIRINGS['newsreader-inter']!,
  altFontPairings: ['source-serif-inter', 'inter-inter'],
  defaultAccentId: 'olive',
  atsScore: 3,
  atsNotes: [
    'Timeline styling may be read out of order by older parsers.',
    'Content remains plain text and links remain selectable.',
    'Pair with an Atlas version for ATS-heavy submissions.',
  ],
  bestFor: ['business', 'management', 'entry-level'],
  bestUse: ['networking', 'print'],
  defaultSectionOrder: [
    'summary',
    'experience',
    'education',
    'skills',
    'certifications',
    'projects',
    'awards',
    'volunteer',
    'references',
  ],
  headerStyle: 'classic',
  skillStyle: 'tags',
  creativeSupport: {
    conservative: { accentUsage: 'lines', divider: 'hairline', headerScale: 1, showAccentGlyphs: false },
    balanced: { accentUsage: 'headings', divider: 'hairline', headerScale: 1.12, showAccentGlyphs: false },
    bold: { accentUsage: 'blocks', divider: 'accent-bar', headerScale: 1.22, showAccentGlyphs: true },
  },
  spacing: { pagePaddingIn: 0.7, sectionGap: 22, itemGap: 11, lineHeight: 1.43 },
}
