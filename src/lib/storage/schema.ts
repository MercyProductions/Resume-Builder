/** Current schema version for each persisted slice. Bump when a slice's shape changes and append a migration step in migrations.ts. */
export const CURRENT_SCHEMA_VERSION = 1

export const STORAGE_KEYS = {
  profile: 'resume-studio:profile',
  resumes: 'resume-studio:resumes',
  settings: 'resume-studio:settings',
} as const

export type StorageSlice = keyof typeof STORAGE_KEYS
