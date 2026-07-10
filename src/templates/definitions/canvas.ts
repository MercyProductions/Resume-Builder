import type { TemplateDefinition } from '@/types'
import { FONT_PAIRINGS } from '@/data/fontPairings'

export const canvas: TemplateDefinition = {
  id: 'canvas',
  name: 'Canvas',
  tagline: 'Portfolio energy for creative introductions',
  engine: 'banner',
  fontPairing: FONT_PAIRINGS['fraunces-inter']!,
  altFontPairings: ['space-grotesk-inter', 'libre-franklin-inter'],
  defaultAccentId: 'slate-blue',
  atsScore: 2,
  atsNotes: [
    'Banner-heavy layout is designed for human readers first.',
    'Use for portfolio, networking, or print conversations.',
    'Create an Atlas version for online application portals.',
  ],
  bestFor: ['creative'],
  bestUse: ['portfolio', 'networking', 'print'],
  defaultSectionOrder: [
    'summary',
    'projects',
    'experience',
    'skills',
    'education',
    'awards',
    'certifications',
    'volunteer',
    'references',
  ],
  headerStyle: 'banner',
  skillStyle: 'tags',
  creativeSupport: {
    conservative: { accentUsage: 'lines', divider: 'hairline', headerScale: 1, showAccentGlyphs: false },
    balanced: { accentUsage: 'blocks', divider: 'thick', headerScale: 1.18, showAccentGlyphs: true },
    bold: { accentUsage: 'blocks', divider: 'accent-bar', headerScale: 1.35, showAccentGlyphs: true },
  },
  spacing: { pagePaddingIn: 0.66, sectionGap: 23, itemGap: 10, lineHeight: 1.42 },
}
