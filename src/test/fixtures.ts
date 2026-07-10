import type { CreativeTokens, Resume, TemplateDefinition } from '@/types'
import { createEmptyProfile } from '@/data/sampleProfile'
import { newId } from '@/lib/utils/ids'

export function createTestResume(overrides: Partial<Resume> = {}): Resume {
  return {
    id: newId(),
    name: 'Test Resume',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    jobType: 'tech',
    content: createEmptyProfile(),
    sections: [],
    design: {
      templateId: 'test-template',
      accentId: 'ink',
      fontPairingId: null,
      creativeLevel: 'balanced',
      density: 'normal',
      dateFormat: 'MMM YYYY',
      pageLimit: null,
    },
    tailoring: null,
    dismissedFindings: [],
    ...overrides,
  }
}

export function createTestTemplate(overrides: Partial<TemplateDefinition> = {}): TemplateDefinition {
  const tokens: CreativeTokens = {
    accentUsage: 'lines',
    divider: 'hairline',
    headerScale: 1,
    showAccentGlyphs: false,
  }
  return {
    id: 'test-template',
    name: 'Test Template',
    tagline: 'A template for tests',
    engine: 'single',
    fontPairing: {
      id: 'test-pairing',
      heading: "'Inter Variable', sans-serif",
      body: "'Inter Variable', sans-serif",
      headingWeight: 600,
      fontsourcePackages: [],
    },
    altFontPairings: [],
    defaultAccentId: 'ink',
    atsScore: 5,
    atsNotes: [],
    bestFor: ['tech'],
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
    creativeSupport: { conservative: tokens, balanced: tokens, bold: tokens },
    spacing: { pagePaddingIn: 0.6, sectionGap: 20, itemGap: 10, lineHeight: 1.4 },
    ...overrides,
  }
}
