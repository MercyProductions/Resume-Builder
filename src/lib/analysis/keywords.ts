import type { KeywordHit, KeywordReport, Resume, SectionKind } from '@/types'
import { KEYWORD_TAXONOMY, type KeywordTaxonomyEntry } from '@/data/keywordTaxonomy'

const STOPWORDS = new Set([
  'a',
  'an',
  'and',
  'are',
  'as',
  'at',
  'be',
  'by',
  'for',
  'from',
  'in',
  'is',
  'of',
  'on',
  'or',
  'our',
  'the',
  'to',
  'with',
  'you',
  'your',
  'will',
  'we',
  'this',
  'that',
])

const BOILERPLATE = [
  'equal opportunity',
  'benefits include',
  'background check',
  'salary range',
  'authorized to work',
  'reasonable accommodation',
]

export function analyzeJobDescription(jobDescription: string, resume: Resume): KeywordReport {
  const jdNorm = normalizeText(jobDescription)
  const resumeIndex = buildResumeIndex(resume)
  const taxonomyHits = new Map<string, KeywordHit>()

  for (const entry of KEYWORD_TAXONOMY) {
    const labels = [entry.term, ...entry.synonyms]
    const jdCount = labels.reduce((sum, label) => sum + countPhrase(jdNorm, normalizeText(label)), 0)
    if (jdCount === 0) continue
    const foundIn = findSectionsForEntry(entry, resumeIndex)
    taxonomyHits.set(entry.term, {
      keyword: entry.term,
      category: entry.category,
      jdCount,
      foundIn,
    })
  }

  for (const candidate of extractHighFrequencyPhrases(jdNorm)) {
    if ([...taxonomyHits.values()].some((hit) => normalizeText(hit.keyword) === candidate)) continue
    const foundIn = findSectionsForPhrase(candidate, resumeIndex)
    taxonomyHits.set(candidate, {
      keyword: candidate,
      category: 'other',
      jdCount: countPhrase(jdNorm, candidate),
      foundIn,
    })
  }

  const hits = [...taxonomyHits.values()].sort((a, b) => b.jdCount - a.jdCount)
  const resumeSkills = resume.content.skills.flatMap((group) => group.skills)
  const extras = resumeSkills.filter((skill) => countPhrase(jdNorm, normalizeText(skill)) === 0)

  return {
    matched: hits.filter((hit) => hit.foundIn.length > 0),
    missing: hits.filter((hit) => hit.foundIn.length === 0),
    extras,
  }
}

export function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9+#./\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function tokenize(value: string): string[] {
  return normalizeText(value)
    .split(/\s+/)
    .map((token) => token.replace(/^[./-]+|[./-]+$/g, ''))
    .filter((token) => token && !STOPWORDS.has(token))
}

function buildResumeIndex(resume: Resume): Map<SectionKind, string> {
  const content = resume.content
  return new Map<SectionKind, string>([
    ['summary', normalizeText(`${content.targetRole} ${content.summary}`)],
    [
      'experience',
      normalizeText(
        content.experience
          .flatMap((item) => [
            item.company,
            item.title,
            item.location,
            ...item.skillsUsed,
            ...item.bullets.map((bullet) => bullet.text),
          ])
          .join(' '),
      ),
    ],
    [
      'education',
      normalizeText(
        content.education
          .flatMap((item) => [item.school, item.degree, ...item.highlights.map((bullet) => bullet.text)])
          .join(' '),
      ),
    ],
    [
      'certifications',
      normalizeText(content.certifications.map((item) => `${item.name} ${item.issuer}`).join(' ')),
    ],
    ['skills', normalizeText(content.skills.flatMap((group) => [group.label, ...group.skills]).join(' '))],
    [
      'projects',
      normalizeText(
        content.projects
          .flatMap((item) => [item.name, item.role, ...item.technologies, ...item.bullets.map((bullet) => bullet.text)])
          .join(' '),
      ),
    ],
    ['awards', normalizeText(content.awards.map((item) => `${item.title} ${item.issuer} ${item.description}`).join(' '))],
    [
      'volunteer',
      normalizeText(
        content.volunteer
          .flatMap((item) => [item.organization, item.role, ...item.bullets.map((bullet) => bullet.text)])
          .join(' '),
      ),
    ],
    ['references', normalizeText(content.referencesStatement)],
  ])
}

function findSectionsForEntry(entry: KeywordTaxonomyEntry, resumeIndex: Map<SectionKind, string>): SectionKind[] {
  const labels = [entry.term, ...entry.synonyms].map(normalizeText)
  return [...resumeIndex.entries()]
    .filter(([, text]) => labels.some((label) => countPhrase(text, label) > 0))
    .map(([section]) => section)
}

function findSectionsForPhrase(phrase: string, resumeIndex: Map<SectionKind, string>): SectionKind[] {
  return [...resumeIndex.entries()]
    .filter(([, text]) => countPhrase(text, phrase) > 0)
    .map(([section]) => section)
}

function countPhrase(text: string, phrase: string): number {
  if (!phrase) return 0
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const matches = text.match(new RegExp(`(^|\\s)${escaped}(?=\\s|$)`, 'g'))
  return matches?.length ?? 0
}

function extractHighFrequencyPhrases(jdNorm: string): string[] {
  const withoutBoilerplate = BOILERPLATE.reduce(
    (text, phrase) => text.replaceAll(phrase, ' '),
    jdNorm,
  )
  const tokens = tokenize(withoutBoilerplate)
  const counts = new Map<string, number>()

  for (const size of [2, 3]) {
    for (let index = 0; index <= tokens.length - size; index++) {
      const phrase = tokens.slice(index, index + size).join(' ')
      if (phrase.length < 5) continue
      counts.set(phrase, (counts.get(phrase) ?? 0) + 1)
    }
  }

  return [...counts.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([phrase]) => phrase)
}
