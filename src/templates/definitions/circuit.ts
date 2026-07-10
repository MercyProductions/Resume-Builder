import type { TemplateDefinition } from '@/types'
import { FONT_PAIRINGS } from '@/data/fontPairings'

export const circuit: TemplateDefinition = {
  id: 'circuit',
  name: 'Circuit',
  tagline: 'Structured, technical, unmistakably engineering',
  engine: 'sidebar',
  fontPairing: FONT_PAIRINGS['ibm-plex']!,
  altFontPairings: ['space-grotesk-inter', 'inter-inter'],
  defaultAccentId: 'teal',
  atsScore: 3,
  atsNotes: [
    'Two-column layout may reorder content on older ATS parsers.',
    'Best for direct online applications reviewed by a modern ATS or a human.',
    'Pair with the ATS-safe version for applicant-tracking-heavy pipelines.',
  ],
  bestFor: ['software', 'cybersecurity', 'tech'],
  bestUse: ['online-application', 'networking'],
  defaultSectionOrder: [
    'summary',
    'skills',
    'experience',
    'projects',
    'education',
    'certifications',
    'awards',
    'volunteer',
    'references',
  ],
  headerStyle: 'split',
  skillStyle: 'rail-list',
  creativeSupport: {
    conservative: { accentUsage: 'lines', divider: 'hairline', headerScale: 1, showAccentGlyphs: false },
    balanced: { accentUsage: 'headings', divider: 'thick', headerScale: 1.1, showAccentGlyphs: true },
    bold: { accentUsage: 'blocks', divider: 'accent-bar', headerScale: 1.2, showAccentGlyphs: true },
  },
  spacing: { pagePaddingIn: 0.55, sectionGap: 20, itemGap: 10, lineHeight: 1.4 },
}
