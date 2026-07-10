import type { Bullet, ExperienceItem, Finding, Resume, SectionConfig } from '@/types'
import { DEFAULT_SECTION_ORDERS, JOB_TYPE_LABELS } from '@/data/sectionOrders'
import { getTemplate } from '@/templates/registry'
import {
  estimateResumeContentHeight,
  estimateResumePageCount,
  PAGE,
  type PaperSize,
} from '@/lib/export/pageMetrics'
import { monthsBetween, todayYearMonth } from '@/lib/utils/dates'

export interface CheckerOptions {
  pageCount?: number
  paperSize?: PaperSize
}

const WEAK_OPENERS = [
  'responsible for',
  'helped',
  'worked on',
  'duties included',
  'tasked with',
  'assisted with',
  'handled',
  'did',
  'made',
  'participated in',
  'in charge of',
  'worked with',
  'supported',
  'was responsible for',
  'provided help with',
]

const BUZZWORDS = [
  'team player',
  'hard worker',
  'go-getter',
  'results-driven',
  'think outside the box',
  'detail-oriented',
  'self-starter',
  'dynamic',
  'synergy',
  'rockstar',
]

const MISSPELLINGS: Record<string, string> = {
  recieved: 'received',
  managment: 'management',
  cardiacc: 'cardiac',
  occured: 'occurred',
  seperate: 'separate',
  definately: 'definitely',
  accomodated: 'accommodated',
  liason: 'liaison',
  chartng: 'charting',
  medcine: 'medicine',
  teh: 'the',
  patinet: 'patient',
  enviroment: 'environment',
}

const STANDARD_TITLE_ALIASES = [
  { canonical: 'Experience', aliases: ['where i worked', 'work history', 'career story'] },
  { canonical: 'Education', aliases: ['schooling', 'classes', 'learning'] },
  { canonical: 'Skills', aliases: ['superpowers', 'toolbox', 'things i know'] },
  { canonical: 'Projects', aliases: ['portfolio projects', 'things i made'] },
  { canonical: 'Certifications', aliases: ['licenses', 'credentials'] },
]

const ONLINE_DOMINANT_TYPES = new Set([
  'healthcare',
  'nursing',
  'business',
  'customer-service',
  'entry-level',
])

export function runChecker(resume: Resume, options: CheckerOptions = {}): Finding[] {
  const findings: Finding[] = []
  const paperSize = options.paperSize ?? 'letter'

  contactRules(resume, findings)
  structureRules(resume, findings)
  validationRules(resume, findings)
  bulletRules(resume, findings)
  balanceRules(resume, findings, options.pageCount, paperSize)
  atsRules(resume, findings)
  spellingRules(resume, findings)

  return findings.filter((finding) => !resume.dismissedFindings.includes(finding.ruleId))
}

function validationRules(resume: Resume, findings: Finding[]) {
  for (const item of resume.content.experience) {
    if (!item.current && item.startDate && item.endDate && item.endDate < item.startDate) {
      findings.push({
        ruleId: `QC-34:${item.id}`,
        severity: 'warning',
        section: 'experience',
        itemId: item.id,
        message: `${item.title || 'A role'} has an end date before its start date.`,
        suggestion: 'Correct the date range before exporting.',
      })
    }
  }

  for (const item of resume.content.education) {
    if (item.startDate && item.endDate && item.endDate < item.startDate) {
      findings.push({
        ruleId: `QC-34:${item.id}`,
        severity: 'warning',
        section: 'education',
        itemId: item.id,
        message: `${item.degree || 'An education item'} has an end date before its start date.`,
        suggestion: 'Correct the date range before exporting.',
      })
    }
  }

  for (const cert of resume.content.certifications) {
    if (cert.issueDate && cert.expiryDate && cert.expiryDate < cert.issueDate) {
      findings.push({
        ruleId: `QC-34:${cert.id}`,
        severity: 'warning',
        section: 'certifications',
        itemId: cert.id,
        message: `${cert.name || 'A certification'} expires before it was issued.`,
        suggestion: 'Correct the certification dates.',
      })
    }
  }

  const badContactLink = resume.content.contact.links.find((link) => link.url && !looksLikeUrl(link.url))
  const badProjectLink = resume.content.projects.find((project) => project.url && !looksLikeUrl(project.url))
  if (badContactLink || badProjectLink) {
    findings.push({
      ruleId: 'QC-35',
      severity: 'tip',
      section: badContactLink ? 'general' : 'projects',
      itemId: badProjectLink?.id,
      message: 'One link does not look like a valid URL.',
      suggestion: 'Use a full URL beginning with https:// when possible.',
    })
  }
}

export function scoreFindings(findings: Finding[]): number {
  const penalty = findings.reduce((sum, finding) => {
    if (finding.severity === 'error') return sum + 8
    if (finding.severity === 'warning') return sum + 4
    return sum + 1
  }, 0)
  return Math.max(20, 100 - penalty)
}

export function scoreLabel(score: number): string {
  if (score >= 90) return 'Excellent'
  if (score >= 78) return 'Strong'
  if (score >= 62) return 'Getting there'
  return 'Needs work'
}

function contactRules(resume: Resume, findings: Finding[]) {
  const { contact } = resume.content
  if (!contact.phone.trim() || !contact.email.trim()) {
    findings.push({
      ruleId: 'QC-01',
      severity: 'error',
      section: 'general',
      message: 'Phone or email is missing.',
      suggestion: 'Add both a phone number and a professional email address before exporting.',
    })
  }

  if (resume.jobType !== 'trades' && contact.links.length === 0) {
    findings.push({
      ruleId: 'QC-02',
      severity: 'warning',
      section: 'general',
      message: 'No LinkedIn, portfolio, or professional link is listed.',
      suggestion: 'Add one relevant link if you have a polished profile or portfolio.',
    })
  }

  if (!contact.location.trim() || looksLikeStreetAddress(contact.location)) {
    findings.push({
      ruleId: 'QC-03',
      severity: 'warning',
      section: 'general',
      message: 'Location is missing or looks like a full street address.',
      suggestion: 'Use city and state only, such as Columbus, OH.',
    })
  }

  if (contact.email && looksUnprofessionalEmail(contact.email)) {
    findings.push({
      ruleId: 'QC-32',
      severity: 'warning',
      section: 'general',
      message: 'The email address may read as informal.',
      suggestion: 'Use a simple firstname.lastname style email when possible.',
    })
  }
}

function structureRules(resume: Resume, findings: Finding[]) {
  if (!resume.content.summary.trim()) {
    findings.push({
      ruleId: 'QC-04',
      severity: 'warning',
      section: 'summary',
      message: 'Summary section is empty.',
      suggestion: 'Add two or three lines that name your role, strengths, and target direction.',
    })
  }

  if (!isConventionalSectionOrder(resume.sections, resume.jobType)) {
    findings.push({
      ruleId: 'QC-05',
      severity: 'tip',
      section: 'general',
      message: `Section order is unusual for ${JOB_TYPE_LABELS[resume.jobType]} resumes.`,
      suggestion: 'Use the recommended order as a safer starting point, then adjust if needed.',
      autoFix: (current) => ({ sections: sortSectionsByConvention(current.sections, current.jobType) }),
    })
  }

  if (!isReverseChronological(resume.content.experience)) {
    findings.push({
      ruleId: 'QC-06',
      severity: 'warning',
      section: 'experience',
      message: 'Experience is not in reverse-chronological order.',
      suggestion: 'Put the current or most recent role first.',
      autoFix: (current) => ({
        content: {
          ...current.content,
          experience: [...current.content.experience].sort(compareExperienceDesc),
        },
      }),
    })
  }

  const gap = largestExperienceGap(resume.content.experience)
  if (gap > 12) {
    findings.push({
      ruleId: 'QC-07',
      severity: 'warning',
      section: 'experience',
      message: `There is an unexplained employment gap of about ${gap} months.`,
      suggestion: 'Address the gap in your summary or add a short custom section when relevant.',
    })
  }
}

function bulletRules(resume: Resume, findings: Finding[]) {
  const openerCounts = new Map<string, number>()
  const allBullets = resume.content.experience.flatMap((item) => item.bullets)

  for (const bullet of allBullets) {
    const opener = firstWord(bullet.text)
    if (opener) openerCounts.set(opener, (openerCounts.get(opener) ?? 0) + 1)
  }

  for (const item of resume.content.experience) {
    const hasMetric = item.bullets.some((bullet) => hasMetricText(bullet.text))
    if (item.bullets.length > 0 && !hasMetric) {
      findings.push({
        ruleId: `QC-11:${item.id}`,
        severity: 'tip',
        section: 'experience',
        itemId: item.id,
        message: `${item.title || 'A role'} has no numbers in its bullets.`,
        suggestion: 'Add scale where true: patients, tickets, calls, dollars, time saved, or percent improved.',
      })
    }

    if (item.bullets.length === 0 || item.bullets.length > 8) {
      findings.push({
        ruleId: `QC-17:${item.id}`,
        severity: 'tip',
        section: 'experience',
        itemId: item.id,
        message:
          item.bullets.length === 0
            ? `${item.title || 'A role'} has no bullets.`
            : `${item.title || 'A role'} has more than 8 bullets.`,
        suggestion: 'Aim for the strongest 4 to 6 bullets on recent roles.',
      })
    }

    for (const bullet of item.bullets) {
      inspectBullet(bullet, item, openerCounts, findings)
    }
  }
}

function inspectBullet(
  bullet: Bullet,
  item: ExperienceItem,
  openerCounts: Map<string, number>,
  findings: Finding[],
) {
  const text = bullet.text.trim()
  const lower = text.toLowerCase()
  const weak = WEAK_OPENERS.find((phrase) => lower.startsWith(phrase))
  if (weak) {
    findings.push({
      ruleId: `QC-10:${item.id}:${bullet.id}`,
      severity: 'warning',
      section: 'experience',
      itemId: item.id,
      message: `Bullet starts with a weak opener: "${weak}".`,
      suggestion: 'Start with a sharper action verb and lead with the outcome or scale.',
    })
  }

  const opener = firstWord(text)
  if (opener && (openerCounts.get(opener) ?? 0) >= 3) {
    findings.push({
      ruleId: `QC-12:${item.id}:${bullet.id}`,
      severity: 'warning',
      section: 'experience',
      itemId: item.id,
      message: `The opening verb "${opener}" is repeated across the resume.`,
      suggestion: 'Vary repeated openers so each bullet feels intentional.',
    })
  }

  if (text.length > 220) {
    findings.push({
      ruleId: `QC-13:${item.id}:${bullet.id}`,
      severity: 'warning',
      section: 'experience',
      itemId: item.id,
      message: 'A bullet is longer than 220 characters.',
      suggestion: 'Split it or trim to the strongest action, context, and result.',
    })
  }

  if (text.length > 0 && text.length < 25) {
    findings.push({
      ruleId: `QC-14:${item.id}:${bullet.id}`,
      severity: 'tip',
      section: 'experience',
      itemId: item.id,
      message: 'A bullet is very short.',
      suggestion: 'Add context or impact so it reads as an accomplishment, not a bare duty.',
    })
  }

  if (/\b(i|my|we|our)\b/i.test(text)) {
    findings.push({
      ruleId: `QC-15:${item.id}:${bullet.id}`,
      severity: 'warning',
      section: 'experience',
      itemId: item.id,
      message: 'First-person language appears in a bullet.',
      suggestion: 'Rewrite resume bullets without I, my, we, or our.',
    })
  }

  const buzzHits = BUZZWORDS.filter((word) => lower.includes(word))
  if (buzzHits.length >= 2) {
    findings.push({
      ruleId: `QC-16:${item.id}:${bullet.id}`,
      severity: 'warning',
      section: 'experience',
      itemId: item.id,
      message: 'A bullet leans on broad buzzwords.',
      suggestion: 'Replace vague claims with concrete actions and outcomes.',
    })
  }
}

function balanceRules(
  resume: Resume,
  findings: Finding[],
  measuredPageCount: number | undefined,
  paperSize: PaperSize,
) {
  const estimatedHeight = estimateResumeContentHeight(resume)
  if (estimatedHeight < PAGE[paperSize].h * 0.55) {
    findings.push({
      ruleId: 'QC-20',
      severity: 'warning',
      section: 'general',
      message: 'The resume looks much shorter than a full page.',
      suggestion: 'Add strong skills, education highlights, projects, certifications, or volunteer work.',
    })
  }

  const pageCount = measuredPageCount ?? estimateResumePageCount(resume, paperSize)
  if (resume.design.pageLimit !== null && pageCount > resume.design.pageLimit) {
    findings.push({
      ruleId: 'QC-21',
      severity: 'warning',
      section: 'general',
      message: `Resume exceeds the ${resume.design.pageLimit}-page limit.`,
      suggestion: 'Use compact density, brief detail level, or trim the longest sections.',
    })
  }

  const skillCount = resume.content.skills.reduce((sum, group) => sum + group.skills.length, 0)
  if (skillCount > 0 && (skillCount < 4 || skillCount > 25)) {
    findings.push({
      ruleId: 'QC-22',
      severity: 'tip',
      section: 'skills',
      message: skillCount < 4 ? 'Skills section is very short.' : 'Skills section may be unfocused.',
      suggestion: 'Aim for a focused set of relevant skills for this target role.',
    })
  }

  if (isGenericSummary(resume)) {
    findings.push({
      ruleId: 'QC-23',
      severity: 'tip',
      section: 'summary',
      message: 'Summary could belong to almost anyone.',
      suggestion: 'Name your specialty, target role, and a skill or experience area from the resume.',
    })
  }

  const today = todayYearMonth()
  for (const cert of resume.content.certifications) {
    if (cert.expiryDate && cert.expiryDate < today) {
      findings.push({
        ruleId: `QC-24:${cert.id}`,
        severity: 'warning',
        section: 'certifications',
        itemId: cert.id,
        message: `${cert.name || 'A certification'} appears expired.`,
        suggestion: 'Renew it, remove it, or clarify the renewal status.',
      })
    }
  }
}

function atsRules(resume: Resume, findings: Finding[]) {
  for (const section of resume.content.customSections) {
    const normalized = normalizeText(section.title)
    const match = STANDARD_TITLE_ALIASES.find((entry) => entry.aliases.includes(normalized))
    if (match) {
      findings.push({
        ruleId: `QC-30:${section.id}`,
        severity: 'warning',
        section: `custom:${section.id}`,
        itemId: section.id,
        message: `"${section.title}" duplicates a standard section title.`,
        suggestion: `Use "${match.canonical}" for better ATS section recognition.`,
      })
    }
  }

  const template = getTemplate(resume.design.templateId)
  if (template.atsScore <= 3 && ONLINE_DOMINANT_TYPES.has(resume.jobType)) {
    findings.push({
      ruleId: 'QC-31',
      severity: 'tip',
      section: 'general',
      message: `${template.name} has an ATS score of ${template.atsScore}/5.`,
      suggestion: 'Create an Atlas ATS version for online applications.',
    })
  }

  if (resume.design.dateFormat === 'YYYY' && largestExperienceGap(resume.content.experience) > 12) {
    findings.push({
      ruleId: 'QC-33',
      severity: 'tip',
      section: 'experience',
      message: 'Year-only dates can obscure employment gaps.',
      suggestion: 'Use month-and-year dates when gaps need context.',
    })
  }
}

function spellingRules(resume: Resume, findings: Finding[]) {
  const text = collectResumeText(resume)
  const lower = text.toLowerCase()
  const misspelling = Object.keys(MISSPELLINGS).find((word) => new RegExp(`\\b${word}\\b`).test(lower))
  const doubled = lower.match(/\b(\w+)\s+\1\b/)

  if (misspelling || doubled) {
    findings.push({
      ruleId: 'QC-40',
      severity: 'warning',
      section: 'general',
      message: misspelling
        ? `Common misspelling found: "${misspelling}".`
        : `Repeated word found: "${doubled?.[0] ?? ''}".`,
      suggestion: misspelling
        ? `Check whether you meant "${MISSPELLINGS[misspelling]}".`
        : 'Remove doubled words and do one careful proofreading pass.',
    })
  }
}

function looksLikeStreetAddress(value: string): boolean {
  return /\b\d{2,6}\s+\w+.*\b(street|st|avenue|ave|road|rd|drive|dr|lane|ln|blvd|boulevard)\b/i.test(
    value,
  )
}

function looksUnprofessionalEmail(email: string): boolean {
  return /(420|x{2,}|sexy|beer|gamer|princess|killer|bossbabe|party)/i.test(email)
}

function looksLikeUrl(value: string): boolean {
  try {
    const url = new URL(value)
    return url.protocol === 'https:' || url.protocol === 'http:'
  } catch {
    return false
  }
}

function isConventionalSectionOrder(sections: SectionConfig[], jobType: Resume['jobType']): boolean {
  const expected = DEFAULT_SECTION_ORDERS[jobType]
  const actual = sections.filter((section) => !section.kind.startsWith('custom:')).map((section) => section.kind)
  const expectedPositions = new Map(expected.map((kind, index) => [kind, index]))
  for (let index = 1; index < actual.length; index++) {
    const previous = expectedPositions.get(actual[index - 1]!) ?? 999
    const current = expectedPositions.get(actual[index]!) ?? 999
    if (previous > current) return false
  }
  return true
}

function sortSectionsByConvention(sections: SectionConfig[], jobType: Resume['jobType']): SectionConfig[] {
  const expected = DEFAULT_SECTION_ORDERS[jobType]
  const expectedPositions = new Map(expected.map((kind, index) => [kind, index]))
  return [...sections].sort((a, b) => {
    const aIndex = expectedPositions.get(a.kind) ?? 999
    const bIndex = expectedPositions.get(b.kind) ?? 999
    return aIndex - bIndex
  })
}

function isReverseChronological(items: ExperienceItem[]): boolean {
  return items.every((item, index) => index === 0 || compareExperienceDesc(items[index - 1]!, item) <= 0)
}

function compareExperienceDesc(a: ExperienceItem, b: ExperienceItem): number {
  const aDate = a.current ? '9999-12' : a.endDate || a.startDate
  const bDate = b.current ? '9999-12' : b.endDate || b.startDate
  return bDate.localeCompare(aDate)
}

function largestExperienceGap(items: ExperienceItem[]): number {
  const sorted = [...items].sort(compareExperienceDesc)
  let largest = 0
  for (let index = 0; index < sorted.length - 1; index++) {
    const newer = sorted[index]!
    const older = sorted[index + 1]!
    const newerStart = newer.startDate
    const olderEnd = older.current ? todayYearMonth() : older.endDate || older.startDate
    if (newerStart && olderEnd) largest = Math.max(largest, monthsBetween(olderEnd, newerStart))
  }
  return largest
}

function firstWord(text: string): string {
  return text.trim().split(/\s+/)[0]?.replace(/[^a-z-]/gi, '').toLowerCase() ?? ''
}

function hasMetricText(text: string): boolean {
  return /(\d|%|\$)/.test(text)
}

function isGenericSummary(resume: Resume): boolean {
  const summary = normalizeText(resume.content.summary)
  if (!summary) return false
  const skills = resume.content.skills.flatMap((group) => group.skills).map(normalizeText)
  const targetTerms = [resume.content.targetRole, JOB_TYPE_LABELS[resume.jobType], ...skills]
    .map(normalizeText)
    .filter(Boolean)
  return !targetTerms.some((term) => summary.includes(term))
}

function collectResumeText(resume: Resume): string {
  const { content } = resume
  return [
    content.summary,
    ...content.experience.flatMap((item) => [
      item.company,
      item.title,
      ...item.bullets.map((bullet) => bullet.text),
      ...item.skillsUsed,
    ]),
    ...content.education.flatMap((item) => [
      item.school,
      item.degree,
      ...item.highlights.map((bullet) => bullet.text),
    ]),
    ...content.certifications.map((item) => `${item.name} ${item.issuer}`),
    ...content.skills.flatMap((group) => [group.label, ...group.skills]),
    ...content.projects.flatMap((item) => [
      item.name,
      item.role,
      ...item.technologies,
      ...item.bullets.map((bullet) => bullet.text),
    ]),
    ...content.awards.map((item) => `${item.title} ${item.issuer} ${item.description}`),
    ...content.volunteer.flatMap((item) => [
      item.organization,
      item.role,
      ...item.bullets.map((bullet) => bullet.text),
    ]),
    ...content.customSections.flatMap((section) => [
      section.title,
      ...section.items.flatMap((item) => [
        item.heading,
        item.body,
        ...item.bullets.map((bullet) => bullet.text),
      ]),
    ]),
  ].join(' ')
}

function normalizeText(value: string): string {
  return value.toLowerCase().replace(/\s+/g, ' ').trim()
}
