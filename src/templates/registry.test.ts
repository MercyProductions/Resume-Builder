import { describe, expect, it } from 'vitest'
import { TEMPLATE_LIST, TEMPLATE_REGISTRY, getTemplate } from './registry'
import { ACCENT_PALETTES } from '@/data/accentPalettes'
import { FONT_PAIRINGS } from '@/data/fontPairings'

const STANDARD_KINDS = new Set([
  'summary',
  'experience',
  'education',
  'certifications',
  'skills',
  'projects',
  'awards',
  'volunteer',
  'references',
])

describe('template registry integrity', () => {
  it('has all 12 planned templates', () => {
    expect(TEMPLATE_LIST).toHaveLength(12)
  })

  it('keys every entry by its own id', () => {
    for (const [key, def] of Object.entries(TEMPLATE_REGISTRY)) {
      expect(def.id).toBe(key)
    }
  })

  it('has no duplicate ids', () => {
    const ids = TEMPLATE_LIST.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('references a valid defaultAccentId', () => {
    const accentIds = new Set(ACCENT_PALETTES.map((a) => a.id))
    for (const def of TEMPLATE_LIST) {
      expect(accentIds.has(def.defaultAccentId)).toBe(true)
    }
  })

  it('references only installed font pairings in altFontPairings', () => {
    for (const def of TEMPLATE_LIST) {
      for (const altId of def.altFontPairings) {
        expect(FONT_PAIRINGS[altId], `${def.id} references unknown font pairing "${altId}"`).toBeDefined()
      }
    }
  })

  it('defines all three creative levels', () => {
    for (const def of TEMPLATE_LIST) {
      expect(def.creativeSupport.conservative).toBeDefined()
      expect(def.creativeSupport.balanced).toBeDefined()
      expect(def.creativeSupport.bold).toBeDefined()
    }
  })

  it('has an ATS score between 1 and 5', () => {
    for (const def of TEMPLATE_LIST) {
      expect(def.atsScore).toBeGreaterThanOrEqual(1)
      expect(def.atsScore).toBeLessThanOrEqual(5)
    }
  })

  it('has at least one ATS note, bestFor entry, and bestUse entry', () => {
    for (const def of TEMPLATE_LIST) {
      expect(def.atsNotes.length).toBeGreaterThan(0)
      expect(def.bestFor.length).toBeGreaterThan(0)
      expect(def.bestUse.length).toBeGreaterThan(0)
    }
  })

  it('defines a defaultSectionOrder covering every standard section exactly once', () => {
    for (const def of TEMPLATE_LIST) {
      const order = def.defaultSectionOrder.filter((k) => !k.startsWith('custom:'))
      expect(new Set(order)).toEqual(STANDARD_KINDS)
      expect(order).toHaveLength(STANDARD_KINDS.size)
    }
  })

  it('falls back to meridian for an unknown template id', () => {
    expect(getTemplate('does-not-exist').id).toBe('meridian')
  })

  it('resolves a known template id to itself', () => {
    expect(getTemplate('circuit').id).toBe('circuit')
  })
})
