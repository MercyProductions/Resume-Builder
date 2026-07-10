import type { TemplateDefinition } from '@/types'
import { FONT_PAIRINGS } from '@/data/fontPairings'

export const meridian: TemplateDefinition = {
  id: 'meridian',
  name: 'Meridian',
  tagline: 'Quiet confidence for any industry',
  engine: 'single',
  fontPairing: FONT_PAIRINGS['source-serif-inter']!,
  altFontPairings: ['inter-inter', 'nunito-inter'],
  defaultAccentId: 'navy',
  atsScore: 5,
  atsNotes: [
    'Single column with standard section titles — reads cleanly on every ATS.',
    'Safe for both online applications and print.',
  ],
  bestFor: ['business', 'management', 'customer-service', 'healthcare', 'trades', 'entry-level'],
  bestUse: ['online-application', 'networking', 'print'],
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
    conservative: { accentUsage: 'lines', divider: 'hairline', headerScale: 1, showAccentGlyphs: false },
    balanced: { accentUsage: 'lines', divider: 'hairline', headerScale: 1.1, showAccentGlyphs: false },
    bold: { accentUsage: 'headings', divider: 'thick', headerScale: 1.2, showAccentGlyphs: true },
  },
  spacing: { pagePaddingIn: 0.65, sectionGap: 20, itemGap: 10, lineHeight: 1.4 },
}
