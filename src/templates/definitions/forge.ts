import type { TemplateDefinition } from '@/types'
import { FONT_PAIRINGS } from '@/data/fontPairings'

export const forge: TemplateDefinition = {
  id: 'forge',
  name: 'Forge',
  tagline: 'Hard-working structure for skilled trades',
  engine: 'single',
  fontPairing: FONT_PAIRINGS['archivo-inter']!,
  altFontPairings: ['inter-inter', 'ibm-plex'],
  defaultAccentId: 'rust',
  atsScore: 4,
  atsNotes: [
    'Single-column layout keeps work history readable.',
    'Heavy headings are decorative and do not hide content.',
    'Certifications and skills are placed high for trades screening.',
  ],
  bestFor: ['trades'],
  bestUse: ['online-application', 'print'],
  defaultSectionOrder: [
    'summary',
    'certifications',
    'skills',
    'experience',
    'education',
    'awards',
    'projects',
    'volunteer',
    'references',
  ],
  headerStyle: 'classic',
  skillStyle: 'grouped-columns',
  creativeSupport: {
    conservative: { accentUsage: 'lines', divider: 'hairline', headerScale: 0.98, showAccentGlyphs: false },
    balanced: { accentUsage: 'headings', divider: 'thick', headerScale: 1.08, showAccentGlyphs: false },
    bold: { accentUsage: 'blocks', divider: 'accent-bar', headerScale: 1.16, showAccentGlyphs: true },
  },
  spacing: { pagePaddingIn: 0.6, sectionGap: 17, itemGap: 8, lineHeight: 1.34 },
}
