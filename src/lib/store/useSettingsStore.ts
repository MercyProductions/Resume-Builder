import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { AppSettings, Id } from '@/types'
import {
  STORAGE_KEYS,
  CURRENT_SCHEMA_VERSION,
  settingsMigrations,
  buildMigrate,
  createQuotaGuardedStorage,
} from '@/lib/storage'

interface SettingsState extends AppSettings {
  setPaperSize: (paperSize: AppSettings['paperSize']) => void
  setDefaultDateFormat: (format: AppSettings['defaultDateFormat']) => void
  setDefaultTemplateId: (templateId: string) => void
  setLastOpenedResumeId: (id: Id | null) => void
  setSettings: (settings: AppSettings) => void
  resetSettings: () => void
}

export const DEFAULT_SETTINGS: AppSettings = {
  paperSize: 'letter',
  defaultDateFormat: 'MMM YYYY',
  defaultTemplateId: 'meridian',
  lastOpenedResumeId: null,
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,
      setPaperSize: (paperSize) => set({ paperSize }),
      setDefaultDateFormat: (defaultDateFormat) => set({ defaultDateFormat }),
      setDefaultTemplateId: (defaultTemplateId) => set({ defaultTemplateId }),
      setLastOpenedResumeId: (lastOpenedResumeId) => set({ lastOpenedResumeId }),
      setSettings: (settings) => set(settings),
      resetSettings: () => set(DEFAULT_SETTINGS),
    }),
    {
      name: STORAGE_KEYS.settings,
      storage: createQuotaGuardedStorage(),
      version: CURRENT_SCHEMA_VERSION,
      migrate: buildMigrate(settingsMigrations),
    },
  ),
)
