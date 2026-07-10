import { describe, expect, it } from 'vitest'
import { computePageCount } from './pageMetrics'

describe('computePageCount', () => {
  it('is always at least 1 page', () => {
    expect(computePageCount(0, 'letter')).toBe(1)
    expect(computePageCount(100, 'letter')).toBe(1)
  })

  it('rounds up to the next page once content exceeds one page height', () => {
    expect(computePageCount(1056, 'letter')).toBe(1)
    expect(computePageCount(1057, 'letter')).toBe(2)
    expect(computePageCount(2112, 'letter')).toBe(2)
    expect(computePageCount(2113, 'letter')).toBe(3)
  })

  it('uses A4 height when paperSize is a4', () => {
    expect(computePageCount(1123, 'a4')).toBe(1)
    expect(computePageCount(1124, 'a4')).toBe(2)
  })
})
