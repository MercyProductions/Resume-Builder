import { Link } from 'react-router-dom'
import { Sparkles, FolderOpen } from 'lucide-react'
import { useProfileStore } from '@/lib/store/useProfileStore'
import { useResumesStore } from '@/lib/store/useResumesStore'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { CompletenessRing } from '@/components/ui/CompletenessRing'
import { computeProfileCompleteness, isProfileEmpty } from '@/lib/utils/profileCompleteness'

export function Dashboard() {
  const profile = useProfileStore((s) => s.profile)
  const loadSampleProfile = useProfileStore((s) => s.loadSampleProfile)
  const resumes = useResumesStore((s) => s.resumes)
  const empty = isProfileEmpty(profile)
  const completeness = computeProfileCompleteness(profile)

  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-2xl font-semibold text-app-ink">
        {empty ? 'Welcome to Resume Studio' : `Welcome back, ${profile.contact.fullName.split(' ')[0]}`}
      </h1>
      <p className="mt-1 text-sm text-app-ink-muted">
        Build a profile once, then generate resumes in distinct, creative styles.
      </p>

      {empty ? (
        <div className="mt-8">
          <EmptyState
            icon={Sparkles}
            title="Start your profile"
            description="Enter your information once and reuse it across every resume you create — or load a sample profile to explore the app first."
            action={
              <div className="flex gap-3">
                <Link to="/profile">
                  <Button>Start your profile</Button>
                </Link>
                <Button variant="secondary" onClick={loadSampleProfile}>
                  Load sample profile
                </Button>
              </div>
            }
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-4 rounded-xl border border-app-border bg-app-surface p-5">
            <CompletenessRing percent={completeness} />
            <div>
              <h2 className="text-sm font-semibold text-app-ink">Your profile</h2>
              <p className="mt-1 text-sm text-app-ink-muted">
                {profile.contact.jobTitle || 'No target role set yet'}
              </p>
              <Link to="/profile" className="mt-3 inline-block text-sm font-medium text-app-accent">
                Edit profile →
              </Link>
            </div>
          </div>
          <div className="rounded-xl border border-app-border bg-app-surface p-5">
            <h2 className="text-sm font-semibold text-app-ink">Saved resumes</h2>
            <p className="mt-1 text-sm text-app-ink-muted">
              {resumes.length === 0
                ? 'No resumes yet'
                : `${resumes.length} resume${resumes.length === 1 ? '' : 's'}`}
            </p>
            <Link to="/resumes" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-app-accent">
              <FolderOpen size={14} /> View saved resumes →
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
