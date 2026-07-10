/**
 * Curated accent colors for resume templates (docs/TEMPLATES.md § Accent palettes).
 * `accent` is used for headings/rules/small text — chosen for AA contrast on white.
 * `accentSoft` is the same hue at ~92% lightness for tinted blocks/rails.
 */
export interface AccentPalette {
  id: string
  name: string
  accent: string
  accentSoft: string
}

export const ACCENT_PALETTES: AccentPalette[] = [
  { id: 'ink', name: 'Ink', accent: '#1a1a1a', accentSoft: '#f2f2f2' },
  { id: 'navy', name: 'Navy', accent: '#1e3a5f', accentSoft: '#eaf0f6' },
  { id: 'forest', name: 'Forest', accent: '#1e4d3b', accentSoft: '#e9f3ee' },
  { id: 'burgundy', name: 'Burgundy', accent: '#6d1f2c', accentSoft: '#f5e9ea' },
  { id: 'teal', name: 'Teal', accent: '#0f5e5e', accentSoft: '#e8f3f3' },
  { id: 'slate-blue', name: 'Slate Blue', accent: '#3d5a80', accentSoft: '#ebeff5' },
  { id: 'rust', name: 'Rust', accent: '#a44a3f', accentSoft: '#f6ece9' },
  { id: 'plum', name: 'Plum', accent: '#5b3758', accentSoft: '#f0eaef' },
  { id: 'olive', name: 'Olive', accent: '#556b2f', accentSoft: '#eef1e7' },
  { id: 'charcoal', name: 'Charcoal', accent: '#36454f', accentSoft: '#eceef0' },
]

export const DEFAULT_ACCENT = ACCENT_PALETTES[0]!

export function getAccent(id: string): AccentPalette {
  return ACCENT_PALETTES.find((a) => a.id === id) ?? DEFAULT_ACCENT
}
