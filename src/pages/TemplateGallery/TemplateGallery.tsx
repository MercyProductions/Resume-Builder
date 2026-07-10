import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LayoutTemplate } from 'lucide-react'
import type { JobType, TemplateDefinition } from '@/types'
import { useProfileStore } from '@/lib/store/useProfileStore'
import { TEMPLATE_LIST } from '@/templates/registry'
import { TemplateCard } from '@/components/gallery/TemplateCard'
import { TemplateFilterBar } from '@/components/gallery/TemplateFilterBar'
import { isProfileEmpty } from '@/lib/utils/profileCompleteness'
import { createSampleProfile } from '@/data/sampleProfile'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'

export function TemplateGallery() {
  const profile = useProfileStore((s) => s.profile)
  const navigate = useNavigate()
  const [jobType, setJobType] = useState<JobType | 'all'>('all')
  const [minAtsScore, setMinAtsScore] = useState(0)

  const previewProfile = isProfileEmpty(profile) ? createSampleProfile() : profile

  const filtered = useMemo(
    () =>
      TEMPLATE_LIST.filter((t) => jobType === 'all' || t.bestFor.includes(jobType)).filter(
        (t) => t.atsScore >= minAtsScore,
      ),
    [jobType, minAtsScore],
  )

  function handleUseTemplate(template: TemplateDefinition) {
    navigate(`/resumes/new?template=${template.id}`)
  }

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-2xl font-semibold text-app-ink">Templates</h1>
      <p className="mt-1 text-sm text-app-ink-muted">
        Each style has a distinct personality and an honest ATS rating.
        {isProfileEmpty(profile) && ' Showing sample data since your profile is still empty.'}
      </p>

      <div className="mt-5">
        <TemplateFilterBar
          jobType={jobType}
          onJobTypeChange={setJobType}
          minAtsScore={minAtsScore}
          onMinAtsScoreChange={setMinAtsScore}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            icon={LayoutTemplate}
            title="No templates match"
            description="Relax the job type or ATS score filter to see more designs."
            action={
              <Button
                type="button"
                onClick={() => {
                  setJobType('all')
                  setMinAtsScore(0)
                }}
              >
                Reset filters
              </Button>
            }
          />
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              profile={previewProfile}
              jobType={jobType === 'all' ? template.bestFor[0]! : jobType}
              actionLabel="Create a resume"
              onAction={handleUseTemplate}
            />
          ))}
        </div>
      )}
    </div>
  )
}
