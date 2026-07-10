import { describe, expect, it } from 'vitest'
import { analyzeBullet, buildBulletFromSlots, examplesForJobType, suggestBulletRewrites } from './bulletBuilder'

describe('bullet builder', () => {
  it('detects weak openers and missing metrics', () => {
    const analysis = analyzeBullet('Helped residents with meals')
    expect(analysis.weakOpener).toBe('helped')
    expect(analysis.hasMetric).toBe(false)
  })

  it('suggests tone-aware rewrites for a CNA-style bullet', () => {
    const rewrites = suggestBulletRewrites('Helped residents with meals', 'healthcare')
    expect(rewrites.some((rewrite) => rewrite.text.startsWith('Documented'))).toBe(true)
    expect(rewrites.some((rewrite) => rewrite.label === 'Add scale')).toBe(true)
  })

  it('builds a bullet from slots and exposes job-type examples', () => {
    expect(
      buildBulletFromSlots({
        actionVerb: 'Assisted',
        what: '12 residents with ADLs',
        context: 'during evening shifts',
        outcome: 'while maintaining safety',
      }),
    ).toBe('Assisted 12 residents with ADLs during evening shifts while maintaining safety.')
    expect(examplesForJobType('nursing').length).toBeGreaterThanOrEqual(3)
  })
})
