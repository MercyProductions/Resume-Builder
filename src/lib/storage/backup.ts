import type { AppSettings, Profile, Resume } from '@/types'
import { CURRENT_SCHEMA_VERSION } from './schema'

export const BACKUP_APP_ID = 'resume-studio'

export interface FullBackup {
  app: typeof BACKUP_APP_ID
  schemaVersion: number
  exportedAt: number
  profile: Profile
  resumes: Resume[]
  settings: AppSettings
}

export interface SingleResumeBackup {
  app: typeof BACKUP_APP_ID
  schemaVersion: number
  exportedAt: number
  resume: Resume
}

export type ParsedImport =
  | { kind: 'full'; backup: FullBackup }
  | { kind: 'resume'; backup: SingleResumeBackup }

export function buildFullBackup(
  profile: Profile,
  resumes: Resume[],
  settings: AppSettings,
): FullBackup {
  return {
    app: BACKUP_APP_ID,
    schemaVersion: CURRENT_SCHEMA_VERSION,
    exportedAt: Date.now(),
    profile,
    resumes,
    settings,
  }
}

export function buildSingleResumeBackup(resume: Resume): SingleResumeBackup {
  return {
    app: BACKUP_APP_ID,
    schemaVersion: CURRENT_SCHEMA_VERSION,
    exportedAt: Date.now(),
    resume,
  }
}

export function downloadJson(filename: string, value: unknown) {
  const blob = new Blob([JSON.stringify(value, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  document.body.append(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}

export function parseResumeStudioJson(text: string): ParsedImport {
  let value: unknown
  try {
    value = JSON.parse(text)
  } catch {
    throw new Error("This file doesn't look like a Resume Studio backup.")
  }

  if (!isRecord(value) || value.app !== BACKUP_APP_ID) {
    throw new Error("This file doesn't look like a Resume Studio backup.")
  }
  if (typeof value.schemaVersion !== 'number' || value.schemaVersion > CURRENT_SCHEMA_VERSION) {
    throw new Error('This backup was created by a newer version of Resume Studio.')
  }

  if ('profile' in value && 'resumes' in value && 'settings' in value) {
    if (!isProfileLike(value.profile) || !Array.isArray(value.resumes) || !isSettingsLike(value.settings)) {
      throw new Error('The backup is missing required profile, resume, or settings data.')
    }
    const resumes = value.resumes
    if (!resumes.every(isResumeLike)) {
      throw new Error('One or more resumes in this backup are invalid.')
    }
    return {
      kind: 'full',
      backup: {
        app: BACKUP_APP_ID,
        schemaVersion: value.schemaVersion,
        exportedAt: numberOrNow(value.exportedAt),
        profile: value.profile,
        resumes,
        settings: value.settings,
      },
    }
  }

  if ('resume' in value && isResumeLike(value.resume)) {
    return {
      kind: 'resume',
      backup: {
        app: BACKUP_APP_ID,
        schemaVersion: value.schemaVersion,
        exportedAt: numberOrNow(value.exportedAt),
        resume: value.resume,
      },
    }
  }

  throw new Error("This file doesn't look like a Resume Studio backup.")
}

export function describeImport(parsed: ParsedImport): string {
  if (parsed.kind === 'resume') return `1 resume: ${parsed.backup.resume.name}`
  const profileName = parsed.backup.profile.contact.fullName || '1 profile'
  const count = parsed.backup.resumes.length
  return `${profileName}, ${count} resume${count === 1 ? '' : 's'}, settings`
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function numberOrNow(value: unknown): number {
  return typeof value === 'number' ? value : Date.now()
}

function isProfileLike(value: unknown): value is Profile {
  return (
    isRecord(value) &&
    isRecord(value.contact) &&
    typeof value.contact.fullName === 'string' &&
    Array.isArray(value.experience) &&
    Array.isArray(value.education) &&
    Array.isArray(value.certifications) &&
    Array.isArray(value.skills) &&
    Array.isArray(value.projects) &&
    Array.isArray(value.awards) &&
    Array.isArray(value.volunteer) &&
    Array.isArray(value.customSections) &&
    typeof value.updatedAt === 'number'
  )
}

function isResumeLike(value: unknown): value is Resume {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    isProfileLike(value.content) &&
    Array.isArray(value.sections) &&
    isRecord(value.design) &&
    typeof value.design.templateId === 'string' &&
    typeof value.design.accentId === 'string' &&
    Array.isArray(value.dismissedFindings)
  )
}

function isSettingsLike(value: unknown): value is AppSettings {
  return (
    isRecord(value) &&
    (value.paperSize === 'letter' || value.paperSize === 'a4') &&
    (value.defaultDateFormat === 'MMM YYYY' ||
      value.defaultDateFormat === 'MM/YYYY' ||
      value.defaultDateFormat === 'YYYY') &&
    typeof value.defaultTemplateId === 'string' &&
    (typeof value.lastOpenedResumeId === 'string' || value.lastOpenedResumeId === null)
  )
}
