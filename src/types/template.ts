import type { JobType, SectionKind } from './resume'

export type LayoutEngine = 'single' | 'sidebar' | 'banner' | 'timeline'

export interface TemplateDefinition {
  id: string // 'meridian'
  name: string // 'Meridian'
  tagline: string // "Quiet confidence for any industry"
  engine: LayoutEngine
  fontPairing: FontPairing
  altFontPairings: string[] // fontPairingIds the user may swap to
  defaultAccentId: string
  atsScore: 1 | 2 | 3 | 4 | 5 // 5 = fully machine-readable
  atsNotes: string[] // concrete risks, shown in gallery ("Two-column body...")
  bestFor: JobType[]
  bestUse: ('online-application' | 'networking' | 'print' | 'portfolio')[]
  defaultSectionOrder: SectionKind[]
  headerStyle: 'classic' | 'centered' | 'banner' | 'split' | 'credential'
  skillStyle: 'inline' | 'tags' | 'grouped-columns' | 'rail-list'
  creativeSupport: Record<'conservative' | 'balanced' | 'bold', CreativeTokens>
  spacing: SpacingScale // base scale; density multiplies it
}

export interface FontPairing {
  id: string
  heading: string // CSS font-family value
  body: string
  headingWeight: number
  fontsourcePackages: string[] // what to npm install
}

export interface CreativeTokens {
  // what "creative level" changes, per template
  accentUsage: 'none' | 'lines' | 'headings' | 'blocks'
  divider: 'none' | 'hairline' | 'thick' | 'accent-bar'
  headerScale: number // name size multiplier, e.g. 1.0 / 1.15 / 1.35
  showAccentGlyphs: boolean // small decorative marks next to section titles
}

export interface SpacingScale {
  pagePaddingIn: number // inches
  sectionGap: number // px at 96dpi
  itemGap: number
  lineHeight: number
}
