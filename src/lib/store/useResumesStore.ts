import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Id, Profile, Resume, SectionKind } from '@/types'
import {
  STORAGE_KEYS,
  CURRENT_SCHEMA_VERSION,
  resumesMigrations,
  buildMigrate,
  createQuotaGuardedStorage,
} from '@/lib/storage'
import { newId } from '@/lib/utils/ids'
import { syncProfileContact, syncProfileSection } from '@/lib/utils/syncProfileSection'

interface ResumesState {
  resumes: Resume[]
  addResume: (resume: Resume) => void
  setResumes: (resumes: Resume[]) => void
  mergeResumes: (resumes: Resume[]) => void
  clearResumes: () => void
  updateResume: (id: Id, updater: (resume: Resume) => Resume) => void
  removeResume: (id: Id) => void
  duplicateResume: (id: Id, newName?: string) => Id | null
  renameResume: (id: Id, name: string) => void
  syncSectionFromProfile: (id: Id, kind: SectionKind, profile: Profile) => void
  syncContactFromProfile: (id: Id, profile: Profile) => void
  createAtsVersion: (id: Id) => Id | null
}

export const useResumesStore = create<ResumesState>()(
  persist(
    (set, get) => ({
      resumes: [],
      addResume: (resume) => set((state) => ({ resumes: [...state.resumes, resume] })),
      setResumes: (resumes) => set({ resumes }),
      mergeResumes: (resumes) =>
        set((state) => {
          const byId = new Map(state.resumes.map((resume) => [resume.id, resume]))
          for (const resume of resumes) byId.set(resume.id, resume)
          return { resumes: [...byId.values()] }
        }),
      clearResumes: () => set({ resumes: [] }),
      updateResume: (id, updater) =>
        set((state) => ({
          resumes: state.resumes.map((r) =>
            r.id === id ? { ...updater(r), updatedAt: Date.now() } : r,
          ),
        })),
      removeResume: (id) =>
        set((state) => ({ resumes: state.resumes.filter((r) => r.id !== id) })),
      duplicateResume: (id, newName) => {
        const source = get().resumes.find((r) => r.id === id)
        if (!source) return null
        const clone: Resume = {
          ...structuredClone(source),
          id: newId(),
          name: newName ?? `${source.name} (Copy)`,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        }
        set((state) => ({ resumes: [...state.resumes, clone] }))
        return clone.id
      },
      renameResume: (id, name) =>
        set((state) => ({
          resumes: state.resumes.map((r) =>
            r.id === id ? { ...r, name, updatedAt: Date.now() } : r,
          ),
        })),
      syncSectionFromProfile: (id, kind, profile) =>
        set((state) => ({
          resumes: state.resumes.map((r) =>
            r.id === id
              ? { ...r, content: syncProfileSection(r.content, profile, kind), updatedAt: Date.now() }
              : r,
          ),
        })),
      syncContactFromProfile: (id, profile) =>
        set((state) => ({
          resumes: state.resumes.map((r) =>
            r.id === id
              ? { ...r, content: syncProfileContact(r.content, profile), updatedAt: Date.now() }
              : r,
          ),
        })),
      createAtsVersion: (id) => {
        const source = get().resumes.find((r) => r.id === id)
        if (!source) return null
        const clone: Resume = {
          ...structuredClone(source),
          id: newId(),
          name: `${source.name} (ATS)`,
          createdAt: Date.now(),
          updatedAt: Date.now(),
          design: { ...structuredClone(source.design), templateId: 'atlas' },
        }
        set((state) => ({ resumes: [...state.resumes, clone] }))
        return clone.id
      },
    }),
    {
      name: STORAGE_KEYS.resumes,
      storage: createQuotaGuardedStorage(),
      version: CURRENT_SCHEMA_VERSION,
      migrate: buildMigrate(resumesMigrations),
    },
  ),
)
