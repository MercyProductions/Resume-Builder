import type { TemplateDefinition } from '@/types'
import { FONT_PAIRINGS } from '@/data/fontPairings'

export const pulse: TemplateDefinition = {
  id: 'pulse',
  name: 'Pulse',
  tagline: 'Clinical, warm, and credential-forward',
  engine: 'single',
  fontPairing: FONT_PAIRINGS['source-serif-source-sans']!,
  altFontPairings: ['source-serif-inter', 'inter-inter'],
  defaultAccentId: 'teal',
  atsScore: 4,
  atsNotes: [
    'Single column with certifications placed high for clinical review.',
    'Credential styling remains text-based and selectable.',
    'Good for nursing roles where humans and ATS both matter.',
  ],
  bestFor: ['nursing', 'healthcare'],
  bestUse: ['online-application', 'print', 'networking'],
  defaultSectionOrder: [
    'summary',
    'certifications',
    'experience',
    'skills',
    'education',
    'awards',
    'volunteer',
    'projects',
    'references',
  ],
  headerStyle: 'credential',
  skillStyle: 'grouped-columns',
  creativeSupport: {
    conservative: { accentUsage: 'lines', divider: 'hairline', headerScale: 1, showAccentGlyphs: false },
    balanced: { accentUsage: 'headings', divider: 'thick', headerScale: 1.12, showAccentGlyphs: true },
    bold: { accentUsage: 'blocks', divider: 'accent-bar', headerScale: 1.22, showAccentGlyphs: true },
  },
  spacing: { pagePaddingIn: 0.65, sectionGap: 19, itemGap: 9, lineHeight: 1.38 },
}
