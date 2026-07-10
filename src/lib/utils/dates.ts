import type { YearMonth } from '@/types'

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
]

const YM_RE = /^\d{4}-(0[1-9]|1[0-2])$/

export function isValidYearMonth(value: string): value is YearMonth {
  return YM_RE.test(value)
}

/** Compares two YearMonth strings chronologically. Negative if a < b. */
export function compareYearMonth(a: YearMonth, b: YearMonth): number {
  return a.localeCompare(b)
}

/** Whole months between two YearMonth strings (b - a). Negative if b precedes a. */
export function monthsBetween(a: YearMonth, b: YearMonth): number {
  const [ay, am] = a.split('-').map(Number) as [number, number]
  const [by, bm] = b.split('-').map(Number) as [number, number]
  return (by - ay) * 12 + (bm - am)
}

export type DateFormat = 'MMM YYYY' | 'MM/YYYY' | 'YYYY'

/** Formats a YearMonth (or null → "Present") per the resume's chosen date format. */
export function formatYearMonth(
  value: YearMonth | null,
  format: DateFormat,
  presentLabel = 'Present',
): string {
  if (value === null) return presentLabel
  if (!isValidYearMonth(value)) return value

  const [year, month] = value.split('-')
  const monthIndex = Number(month) - 1

  switch (format) {
    case 'MMM YYYY':
      return `${MONTHS[monthIndex] ?? month} ${year}`
    case 'MM/YYYY':
      return `${month}/${year}`
    case 'YYYY':
      return year ?? value
  }
}

/** Formats a start/end date range consistently, collapsing to a single label when current. */
export function formatDateRange(
  start: YearMonth | null,
  end: YearMonth | null,
  current: boolean,
  format: DateFormat,
): string {
  const startLabel = start ? formatYearMonth(start, format) : ''
  const endLabel = current ? 'Present' : end ? formatYearMonth(end, format) : 'Present'
  if (!startLabel) return endLabel
  return `${startLabel} – ${endLabel}`
}

/** Today as a YearMonth string, for defaulting new items and gap calculations. */
export function todayYearMonth(): YearMonth {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
}
