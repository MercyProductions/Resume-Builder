import type { TemplateDefinition } from '@/types'
import { FONT_PAIRINGS } from '@/data/fontPairings'

export const metro: TemplateDefinition = {
  id: 'metro',
  name: 'Metro',
  tagline: 'Everything that matters, on one page',
  engine: 'single',
  fontPairing: FONT_PAIRINGS['inter-inter']!,
  altFontPairings: ['source-serif-inter', 'ibm-plex'],
  defaultAccentId: 'charcoal',
  atsScore: 4,
  atsNotes: [
    'Tight spacing keeps everything on one page without sacrificing structure.',
    'Standard single-column layout parses reliably.',
  ],
  bestFor: ['business', 'management', 'tech', 'healthcare'],
  bestUse: ['online-application', 'print'],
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
  skillStyle: 'grouped-columns',
  creativeSupport: {
    conservative: { accentUsage: 'none', divider: 'hairline', headerScale: 0.95, showAccentGlyphs: false },
    balanced: { accentUsage: 'lines', divider: 'hairline', headerScale: 1, showAccentGlyphs: false },
    bold: { accentUsage: 'headings', divider: 'thick', headerScale: 1.05, showAccentGlyphs: false },
  },
  spacing: { pagePaddingIn: 0.5, sectionGap: 14, itemGap: 6, lineHeight: 1.3 },
}
