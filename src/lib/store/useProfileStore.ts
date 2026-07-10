import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Profile } from '@/types'
import {
  STORAGE_KEYS,
  CURRENT_SCHEMA_VERSION,
  profileMigrations,
  buildMigrate,
  createQuotaGuardedStorage,
} from '@/lib/storage'
import { createEmptyProfile, createSampleProfile } from '@/data/sampleProfile'

interface ProfileState {
  profile: Profile
  setProfile: (profile: Profile) => void
  replaceProfile: (profile: Profile) => void
  updateProfile: (updater: (profile: Profile) => Profile) => void
  loadSampleProfile: () => void
  resetProfile: () => void
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      profile: createEmptyProfile(),
      setProfile: (profile) => set({ profile: { ...profile, updatedAt: Date.now() } }),
      replaceProfile: (profile) => set({ profile }),
      updateProfile: (updater) =>
        set((state) => ({ profile: { ...updater(state.profile), updatedAt: Date.now() } })),
      loadSampleProfile: () => set({ profile: createSampleProfile() }),
      resetProfile: () => set({ profile: createEmptyProfile() }),
    }),
    {
      name: STORAGE_KEYS.profile,
      storage: createQuotaGuardedStorage(),
      version: CURRENT_SCHEMA_VERSION,
      migrate: buildMigrate(profileMigrations),
    },
  ),
)
