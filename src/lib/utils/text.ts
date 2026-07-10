/** Collapses runs of whitespace and trims — used before any text analysis. */
export function normalizeWhitespace(text: string): string {
  return text.replace(/\s+/g, ' ').trim()
}

export function isBlank(text: string): boolean {
  return normalizeWhitespace(text).length === 0
}

export function wordCount(text: string): number {
  const trimmed = normalizeWhitespace(text)
  return trimmed === '' ? 0 : trimmed.split(' ').length
}
