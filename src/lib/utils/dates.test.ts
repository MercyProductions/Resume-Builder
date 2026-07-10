import { describe, expect, it } from 'vitest'
import {
  compareYearMonth,
  formatDateRange,
  formatYearMonth,
  isValidYearMonth,
  monthsBetween,
} from './dates'

describe('isValidYearMonth', () => {
  it('accepts valid YearMonth strings', () => {
    expect(isValidYearMonth('2024-01')).toBe(true)
    expect(isValidYearMonth('2024-12')).toBe(true)
  })

  it('rejects invalid strings', () => {
    expect(isValidYearMonth('2024-00')).toBe(false)
    expect(isValidYearMonth('2024-13')).toBe(false)
    expect(isValidYearMonth('2024')).toBe(false)
    expect(isValidYearMonth('not-a-date')).toBe(false)
  })
})

describe('compareYearMonth', () => {
  it('sorts chronologically', () => {
    expect(compareYearMonth('2024-01', '2024-02')).toBeLessThan(0)
    expect(compareYearMonth('2024-02', '2024-01')).toBeGreaterThan(0)
    expect(compareYearMonth('2024-01', '2024-01')).toBe(0)
    expect(compareYearMonth('2023-12', '2024-01')).toBeLessThan(0)
  })
})

describe('monthsBetween', () => {
  it('computes whole months between two dates', () => {
    expect(monthsBetween('2023-01', '2024-01')).toBe(12)
    expect(monthsBetween('2024-01', '2024-06')).toBe(5)
    expect(monthsBetween('2024-06', '2024-01')).toBe(-5)
    expect(monthsBetween('2024-01', '2024-01')).toBe(0)
  })
})

describe('formatYearMonth', () => {
  it('formats MMM YYYY', () => {
    expect(formatYearMonth('2024-06', 'MMM YYYY')).toBe('Jun 2024')
  })
  it('formats MM/YYYY', () => {
    expect(formatYearMonth('2024-06', 'MM/YYYY')).toBe('06/2024')
  })
  it('formats YYYY', () => {
    expect(formatYearMonth('2024-06', 'YYYY')).toBe('2024')
  })
  it('formats null as the present label', () => {
    expect(formatYearMonth(null, 'MMM YYYY')).toBe('Present')
    expect(formatYearMonth(null, 'MMM YYYY', 'In progress')).toBe('In progress')
  })
})

describe('formatDateRange', () => {
  it('formats a closed range', () => {
    expect(formatDateRange('2022-01', '2024-06', false, 'MMM YYYY')).toBe(
      'Jan 2022 – Jun 2024',
    )
  })
  it('formats a current range as Present regardless of endDate', () => {
    expect(formatDateRange('2022-01', null, true, 'MMM YYYY')).toBe(
      'Jan 2022 – Present',
    )
  })
  it('handles a null start gracefully', () => {
    expect(formatDateRange(null, '2024-06', false, 'MMM YYYY')).toBe('Jun 2024')
  })
})
