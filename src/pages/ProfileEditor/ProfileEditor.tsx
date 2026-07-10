import { useEffect, useRef, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { useProfileStore } from '@/lib/store/useProfileStore'
import { ContactEditor } from '@/components/editor/ContactEditor'
import { SummaryEditor } from '@/components/editor/SummaryEditor'
import { ExperienceEditor } from '@/components/editor/ExperienceEditor'
import { EducationEditor } from '@/components/editor/EducationEditor'
import { CertificationsEditor } from '@/components/editor/CertificationsEditor'
import { SkillsEditor } from '@/components/editor/SkillsEditor'
import { ProjectsEditor } from '@/components/editor/ProjectsEditor'
import { AwardsEditor } from '@/components/editor/AwardsEditor'
import { VolunteerEditor } from '@/components/editor/VolunteerEditor'
import { CustomSectionsEditor } from '@/components/editor/CustomSectionsEditor'
import { PROFILE_SECTIONS, isProfileSectionComplete, type ProfileSectionKey } from '@/lib/utils/profileCompleteness'
import type { Profile } from '@/types'

type SectionKey = ProfileSectionKey

export function ProfileEditor() {
  const profile = useProfileStore((s) => s.profile)
  const updateProfile = useProfileStore((s) => s.updateProfile)
  const [active, setActive] = useState<SectionKey>('contact')
  const [showSaved, setShowSaved] = useState(false)
  const savedTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    setShowSaved(true)
    savedTimeout.current = setTimeout(() => setShowSaved(false), 1500)
    return () => clearTimeout(savedTimeout.current)
  }, [profile.updatedAt])

  const completedCount = PROFILE_SECTIONS.filter((s) => isProfileSectionComplete(profile, s.key)).length

  function patchProfile(patch: Partial<Profile>) {
    updateProfile((p) => ({ ...p, ...patch }))
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-app-ink">Profile</h1>
          <p className="mt-1 text-sm text-app-ink-muted">
            {completedCount} of {PROFILE_SECTIONS.length} sections complete — everything here becomes
            available to every resume you create.
          </p>
        </div>
        <span
          className={`text-xs font-medium text-app-ink-muted transition-opacity ${showSaved ? 'opacity-100' : 'opacity-0'}`}
        >
          Saved
        </span>
      </div>

      <div className="mt-6 flex flex-col gap-6 md:flex-row">
        <nav className="flex shrink-0 gap-1 overflow-x-auto md:w-48 md:flex-col md:overflow-visible">
          {PROFILE_SECTIONS.map((section) => {
            const complete = isProfileSectionComplete(profile, section.key)
            return (
              <button
                key={section.key}
                onClick={() => setActive(section.key)}
                className={`flex shrink-0 items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                  active === section.key
                    ? 'bg-app-accent-soft text-app-accent'
                    : 'text-app-ink-muted hover:bg-app-surface-subtle hover:text-app-ink'
                }`}
              >
                {section.label}
                {complete && <CheckCircle2 size={14} className="text-emerald-500" />}
              </button>
            )
          })}
        </nav>

        <div className="min-w-0 flex-1 rounded-xl border border-app-border bg-app-surface p-5">
          {active === 'contact' && (
            <ContactEditor contact={profile.contact} onChange={(contact) => patchProfile({ contact })} />
          )}
          {active === 'summary' && (
            <SummaryEditor
              targetRole={profile.targetRole}
              summary={profile.summary}
              referencesStatement={profile.referencesStatement}
              onChange={patchProfile}
            />
          )}
          {active === 'experience' && (
            <ExperienceEditor
              items={profile.experience}
              onChange={(experience) => patchProfile({ experience })}
            />
          )}
          {active === 'education' && (
            <EducationEditor
              items={profile.education}
              onChange={(education) => patchProfile({ education })}
            />
          )}
          {active === 'certifications' && (
            <CertificationsEditor
              items={profile.certifications}
              onChange={(certifications) => patchProfile({ certifications })}
            />
          )}
          {active === 'skills' && (
            <SkillsEditor groups={profile.skills} onChange={(skills) => patchProfile({ skills })} />
          )}
          {active === 'projects' && (
            <ProjectsEditor
              items={profile.projects}
              onChange={(projects) => patchProfile({ projects })}
            />
          )}
          {active === 'awards' && (
            <AwardsEditor items={profile.awards} onChange={(awards) => patchProfile({ awards })} />
          )}
          {active === 'volunteer' && (
            <VolunteerEditor
              items={profile.volunteer}
              onChange={(volunteer) => patchProfile({ volunteer })}
            />
          )}
          {active === 'custom' && (
            <CustomSectionsEditor
              sections={profile.customSections}
              onChange={(customSections) => patchProfile({ customSections })}
            />
          )}
        </div>
      </div>
    </div>
  )
}
