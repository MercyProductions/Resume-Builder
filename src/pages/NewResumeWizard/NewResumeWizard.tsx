import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import type { JobType, Resume, TemplateDefinition } from '@/types'
import { useProfileStore } from '@/lib/store/useProfileStore'
import { useResumesStore } from '@/lib/store/useResumesStore'
import { useSettingsStore } from '@/lib/store/useSettingsStore'
import { JOB_TYPE_LABELS, DEFAULT_SECTION_ORDERS } from '@/data/sectionOrders'
import { TEMPLATE_LIST } from '@/templates/registry'
import { TemplateCard } from '@/components/gallery/TemplateCard'
import { reconcileSections } from '@/templates/renderModel'
import { isProfileEmpty } from '@/lib/utils/profileCompleteness'
import { createSampleProfile } from '@/data/sampleProfile'
import { newId } from '@/lib/utils/ids'
import { Button } from '@/components/ui/Button'

const CREATIVE_LEVELS: {
  value: Resume['design']['creativeLevel']
  label: string
  description: string
}[] = [
  {
    value: 'conservative',
    label: 'Conservative',
    description: 'Minimal color and decoration — safest for traditional employers.',
  },
  {
    value: 'balanced',
    label: 'Balanced',
    description: 'A confident but professional amount of personality.',
  },
  {
    value: 'bold',
    label: 'Bold',
    description: 'Stronger color, larger type, more visual structure.',
  },
]

function StepDot({ active, done, label }: { active: boolean; done: boolean; label: string }) {
  return (
    <span
      className={`flex items-center gap-1.5 ${active ? 'text-app-accent' : done ? 'text-app-ink' : 'text-app-ink-muted'}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${active || done ? 'bg-app-accent' : 'bg-app-border'}`} />
      {label}
    </span>
  )
}

export function NewResumeWizard() {
  const navigate = useNavigate()
  const profile = useProfileStore((s) => s.profile)
  const addResume = useResumesStore((s) => s.addResume)
  const defaultDateFormat = useSettingsStore((s) => s.defaultDateFormat)

  const [step, setStep] = useState(1)
  const [jobType, setJobType] = useState<JobType | null>(null)
  const [creativeLevel, setCreativeLevel] = useState<Resume['design']['creativeLevel']>('balanced')

  const previewProfile = isProfileEmpty(profile) ? createSampleProfile() : profile

  const candidateTemplates = useMemo(() => {
    if (!jobType) return []
    const matches = TEMPLATE_LIST.filter((t) => t.bestFor.includes(jobType))
    return matches.length > 0 ? matches : TEMPLATE_LIST
  }, [jobType])

  function handleCreate(template: TemplateDefinition) {
    if (!jobType) return
    const content = structuredClone(previewProfile)
    const order = DEFAULT_SECTION_ORDERS[jobType]
    const baseResume: Resume = {
      id: newId(),
      name: `${JOB_TYPE_LABELS[jobType]} — ${template.name}`,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      jobType,
      content,
      sections: order.map((kind) => ({ kind, visible: true, detailLevel: 'standard' as const })),
      design: {
        templateId: template.id,
        accentId: template.defaultAccentId,
        fontPairingId: null,
        creativeLevel,
        density: 'normal',
        dateFormat: defaultDateFormat,
        pageLimit: 1,
      },
      tailoring: null,
      dismissedFindings: [],
    }
    const resume: Resume = { ...baseResume, sections: reconcileSections(baseResume) }
    addResume(resume)
    navigate(`/builder/${resume.id}`)
  }

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-2xl font-semibold text-app-ink">Create a resume</h1>
      <p className="mt-1 text-sm text-app-ink-muted">Target job type → creative level → template.</p>

      <div className="mt-6 flex items-center gap-4 text-xs font-medium">
        <StepDot active={step === 1} done={step > 1} label="Job type" />
        <StepDot active={step === 2} done={step > 2} label="Creative level" />
        <StepDot active={step === 3} done={false} label="Template" />
      </div>

      {step === 1 && (
        <div className="mt-6">
          <div className="flex flex-wrap gap-2">
            {Object.entries(JOB_TYPE_LABELS).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setJobType(value as JobType)}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  jobType === value
                    ? 'border-app-accent bg-app-accent-soft text-app-accent'
                    : 'border-app-border text-app-ink hover:bg-app-surface-subtle'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <Button className="mt-6" disabled={!jobType} onClick={() => setStep(2)}>
            Continue
          </Button>
        </div>
      )}

      {step === 2 && (
        <div className="mt-6">
          <div className="grid gap-3 sm:grid-cols-3">
            {CREATIVE_LEVELS.map((level) => (
              <button
                key={level.value}
                type="button"
                onClick={() => setCreativeLevel(level.value)}
                className={`rounded-xl border p-4 text-left transition-colors ${
                  creativeLevel === level.value
                    ? 'border-app-accent bg-app-accent-soft'
                    : 'border-app-border hover:bg-app-surface-subtle'
                }`}
              >
                <h3 className="text-sm font-semibold text-app-ink">{level.label}</h3>
                <p className="mt-1 text-xs text-app-ink-muted">{level.description}</p>
              </button>
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <Button variant="secondary" onClick={() => setStep(1)}>
              Back
            </Button>
            <Button onClick={() => setStep(3)}>Continue</Button>
          </div>
        </div>
      )}

      {step === 3 && jobType && (
        <div className="mt-6">
          {!TEMPLATE_LIST.some((t) => t.bestFor.includes(jobType)) && (
            <p className="mb-4 text-sm text-app-ink-muted">
              No templates are tuned specifically for this job type yet — here's the full roster.
            </p>
          )}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {candidateTemplates.map((template) => (
              <TemplateCard
                key={template.id}
                template={template}
                profile={previewProfile}
                jobType={jobType}
                actionLabel="Use this template"
                onAction={handleCreate}
              />
            ))}
          </div>
          <Button variant="secondary" className="mt-6" onClick={() => setStep(2)}>
            Back
          </Button>
        </div>
      )}
    </div>
  )
}
