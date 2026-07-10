import type { FontPairing } from '@/types'

/**
 * Central font-pairing registry (docs/TEMPLATES.md § Fonts to install). Each wave-1 template
 * references one of these as its default `fontPairing` and lists others as `altFontPairings`
 * the Design tab can swap to (Phase 4). Family names must match the @fontsource package's
 * registered `font-family` exactly, or the browser silently falls back to a system font.
 */
export const FONT_PAIRINGS: Record<string, FontPairing> = {
  'source-serif-inter': {
    id: 'source-serif-inter',
    heading: "'Source Serif 4 Variable', serif",
    body: "'Inter Variable', sans-serif",
    headingWeight: 600,
    fontsourcePackages: ['@fontsource-variable/source-serif-4', '@fontsource-variable/inter'],
  },
  'inter-inter': {
    id: 'inter-inter',
    heading: "'Inter Variable', sans-serif",
    body: "'Inter Variable', sans-serif",
    headingWeight: 700,
    fontsourcePackages: ['@fontsource-variable/inter'],
  },
  'space-grotesk-inter': {
    id: 'space-grotesk-inter',
    heading: "'Space Grotesk Variable', sans-serif",
    body: "'Inter Variable', sans-serif",
    headingWeight: 600,
    fontsourcePackages: ['@fontsource-variable/space-grotesk', '@fontsource-variable/inter'],
  },
  'ibm-plex': {
    id: 'ibm-plex',
    heading: "'IBM Plex Sans', sans-serif",
    body: "'IBM Plex Sans', sans-serif",
    headingWeight: 600,
    fontsourcePackages: ['@fontsource/ibm-plex-sans'],
  },
  'nunito-inter': {
    id: 'nunito-inter',
    heading: "'Nunito Sans Variable', sans-serif",
    body: "'Inter Variable', sans-serif",
    headingWeight: 800,
    fontsourcePackages: ['@fontsource-variable/nunito-sans', '@fontsource-variable/inter'],
  },
  'fraunces-libre': {
    id: 'fraunces-libre',
    heading: "'Fraunces Variable', serif",
    body: "'Libre Franklin Variable', sans-serif",
    headingWeight: 650,
    fontsourcePackages: ['@fontsource-variable/fraunces', '@fontsource-variable/libre-franklin'],
  },
  'source-serif-source-sans': {
    id: 'source-serif-source-sans',
    heading: "'Source Serif 4 Variable', serif",
    body: "'Source Sans 3 Variable', sans-serif",
    headingWeight: 650,
    fontsourcePackages: ['@fontsource-variable/source-serif-4', '@fontsource-variable/source-sans-3'],
  },
  'newsreader-inter': {
    id: 'newsreader-inter',
    heading: "'Newsreader Variable', serif",
    body: "'Inter Variable', sans-serif",
    headingWeight: 600,
    fontsourcePackages: ['@fontsource-variable/newsreader', '@fontsource-variable/inter'],
  },
  'libre-franklin-inter': {
    id: 'libre-franklin-inter',
    heading: "'Libre Franklin Variable', sans-serif",
    body: "'Inter Variable', sans-serif",
    headingWeight: 700,
    fontsourcePackages: ['@fontsource-variable/libre-franklin', '@fontsource-variable/inter'],
  },
  'archivo-inter': {
    id: 'archivo-inter',
    heading: "'Archivo Variable', sans-serif",
    body: "'Inter Variable', sans-serif",
    headingWeight: 800,
    fontsourcePackages: ['@fontsource-variable/archivo', '@fontsource-variable/inter'],
  },
  'fraunces-inter': {
    id: 'fraunces-inter',
    heading: "'Fraunces Variable', serif",
    body: "'Inter Variable', sans-serif",
    headingWeight: 650,
    fontsourcePackages: ['@fontsource-variable/fraunces', '@fontsource-variable/inter'],
  },
}

export function getFontPairing(id: string, fallback: FontPairing): FontPairing {
  return FONT_PAIRINGS[id] ?? fallback
}
