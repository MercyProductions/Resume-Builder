import type { TemplateDefinition } from '@/types'
import { FONT_PAIRINGS } from '@/data/fontPairings'

export const atlas: TemplateDefinition = {
  id: 'atlas',
  name: 'Atlas',
  tagline: 'Nothing between your experience and the reader',
  engine: 'single',
  fontPairing: FONT_PAIRINGS['inter-inter']!,
  altFontPairings: ['source-serif-inter'],
  defaultAccentId: 'ink',
  atsScore: 5,
  atsNotes: [
    'Zero decorative elements — the most conservative option in the roster.',
    'Best choice when an employer explicitly asks for a plain, text-friendly resume.',
  ],
  bestFor: ['business', 'healthcare', 'customer-service', 'management', 'entry-level'],
  bestUse: ['online-application'],
  defaultSectionOrder: [
    'summary',
    'experience',
    'education',
    'certifications',
    'skills',
    'projects',
    'awards',
    'volunteer',
    'references',
  ],
  headerStyle: 'classic',
  skillStyle: 'inline',
  creativeSupport: {
    conservative: { accentUsage: 'none', divider: 'none', headerScale: 1, showAccentGlyphs: false },
    balanced: { accentUsage: 'none', divider: 'hairline', headerScale: 1.05, showAccentGlyphs: false },
    bold: { accentUsage: 'lines', divider: 'hairline', headerScale: 1.1, showAccentGlyphs: false },
  },
  spacing: { pagePaddingIn: 0.65, sectionGap: 18, itemGap: 9, lineHeight: 1.4 },
}
