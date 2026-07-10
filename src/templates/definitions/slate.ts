import type { TemplateDefinition } from '@/types'
import { FONT_PAIRINGS } from '@/data/fontPairings'

export const slate: TemplateDefinition = {
  id: 'slate',
  name: 'Slate',
  tagline: 'Modern minimal, built for a screen',
  engine: 'single',
  fontPairing: FONT_PAIRINGS['space-grotesk-inter']!,
  altFontPairings: ['inter-inter', 'ibm-plex'],
  defaultAccentId: 'slate-blue',
  atsScore: 4,
  atsNotes: [
    'Large name treatment and a quiet contact row still parse as plain text.',
    'Skill tags render as comma-separated text to most parsers.',
  ],
  bestFor: ['tech', 'software', 'business'],
  bestUse: ['online-application', 'networking'],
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
  headerStyle: 'split',
  skillStyle: 'tags',
  creativeSupport: {
    conservative: { accentUsage: 'lines', divider: 'hairline', headerScale: 1.05, showAccentGlyphs: false },
    balanced: { accentUsage: 'headings', divider: 'thick', headerScale: 1.15, showAccentGlyphs: false },
    bold: { accentUsage: 'blocks', divider: 'accent-bar', headerScale: 1.3, showAccentGlyphs: true },
  },
  spacing: { pagePaddingIn: 0.7, sectionGap: 22, itemGap: 10, lineHeight: 1.45 },
}
