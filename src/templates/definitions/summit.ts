import type { TemplateDefinition } from '@/types'
import { FONT_PAIRINGS } from '@/data/fontPairings'

export const summit: TemplateDefinition = {
  id: 'summit',
  name: 'Summit',
  tagline: 'Executive clarity with a quiet editorial edge',
  engine: 'single',
  fontPairing: FONT_PAIRINGS['fraunces-libre']!,
  altFontPairings: ['source-serif-inter', 'libre-franklin-inter'],
  defaultAccentId: 'burgundy',
  atsScore: 4,
  atsNotes: [
    'Single-column structure keeps reading order clear.',
    'Small-caps styling and rules are decorative only.',
    'Best for senior roles where a refined print version matters.',
  ],
  bestFor: ['management', 'business'],
  bestUse: ['networking', 'print', 'online-application'],
  defaultSectionOrder: [
    'summary',
    'experience',
    'awards',
    'skills',
    'education',
    'certifications',
    'projects',
    'volunteer',
    'references',
  ],
  headerStyle: 'centered',
  skillStyle: 'inline',
  creativeSupport: {
    conservative: { accentUsage: 'lines', divider: 'hairline', headerScale: 1, showAccentGlyphs: false },
    balanced: { accentUsage: 'headings', divider: 'hairline', headerScale: 1.16, showAccentGlyphs: false },
    bold: { accentUsage: 'headings', divider: 'thick', headerScale: 1.28, showAccentGlyphs: true },
  },
  spacing: { pagePaddingIn: 0.72, sectionGap: 22, itemGap: 10, lineHeight: 1.42 },
}
