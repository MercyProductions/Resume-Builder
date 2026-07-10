import type { JobType } from '@/types'
import { BULLET_EXAMPLES } from '@/data/bulletExamples'
import { type BulletTone, verbsForTone } from '@/data/verbBanks'

const WEAK_OPENERS = [
  'responsible for',
  'helped',
  'worked on',
  'duties included',
  'tasked with',
  'assisted with',
  'handled',
  'worked with',
]

export interface BulletRewrite {
  label: string
  text: string
}

export interface BulletSlots {
  actionVerb: string
  what: string
  context: string
  outcome: string
}

export interface BulletAnalysis {
  weakOpener: string | null
  hasMetric: boolean
  tooLong: boolean
  tooShort: boolean
}

export function analyzeBullet(text: string): BulletAnalysis {
  const normalized = text.trim().toLowerCase()
  return {
    weakOpener: WEAK_OPENERS.find((phrase) => normalized.startsWith(phrase)) ?? null,
    hasMetric: /(\d|%|\$)/.test(text),
    tooLong: text.length > 220,
    tooShort: text.trim().length > 0 && text.trim().length < 25,
  }
}

export function suggestBulletRewrites(text: string, tone: BulletTone): BulletRewrite[] {
  const analysis = analyzeBullet(text)
  const verbs = verbsForTone(tone).slice(0, 8)
  const suggestions: BulletRewrite[] = []

  if (analysis.weakOpener) {
    for (const verb of verbs.slice(0, 5)) {
      suggestions.push({
        label: `Start with "${capitalize(verb)}"`,
        text: replaceWeakOpener(text, analysis.weakOpener, capitalize(verb)),
      })
    }
  }

  if (!analysis.hasMetric && text.trim()) {
    suggestions.push({
      label: 'Add scale',
      text: `${trimTerminalPunctuation(text)} for [number] patients, customers, tickets, or tasks per shift.`,
    })
  }

  if (analysis.tooLong) {
    const split = splitLongBullet(text)
    if (split.length > 1) {
      suggestions.push({ label: 'Split first idea', text: split[0]! })
      suggestions.push({ label: 'Split second idea', text: split[1]! })
    }
  }

  if (suggestions.length === 0 && text.trim()) {
    suggestions.push({
      label: 'Tighten wording',
      text: trimTerminalPunctuation(text),
    })
  }

  return suggestions
}

export function buildBulletFromSlots(slots: BulletSlots): string {
  return [slots.actionVerb, slots.what, slots.context, slots.outcome]
    .map((part) => part.trim())
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ')
    .replace(/\.$/, '') + '.'
}

export function examplesForJobType(jobType: JobType): string[] {
  return BULLET_EXAMPLES[jobType]
}

function replaceWeakOpener(text: string, opener: string, replacement: string): string {
  return text.replace(new RegExp(`^${escapeRegExp(opener)}\\b`, 'i'), replacement)
}

function splitLongBullet(text: string): string[] {
  const parts = text
    .split(/\s+(?:and|while|by|which)\s+/i)
    .map((part) => trimTerminalPunctuation(part))
    .filter((part) => part.length > 20)
  return parts.slice(0, 2).map((part) => `${part}.`)
}

function trimTerminalPunctuation(text: string): string {
  return text.trim().replace(/[.;,\s]+$/, '')
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1)
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
