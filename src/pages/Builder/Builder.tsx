import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import * as Dialog from '@radix-ui/react-dialog'
import { X, Download, FileJson, Printer, RefreshCw, ShieldCheck } from 'lucide-react'
import type { Resume, SectionKind } from '@/types'
import { useResumesStore } from '@/lib/store/useResumesStore'
import { useProfileStore } from '@/lib/store/useProfileStore'
import { useSettingsStore } from '@/lib/store/useSettingsStore'
import { getTemplate } from '@/templates/registry'
import { reconcileSections } from '@/templates/renderModel'
import { sectionTitle } from '@/templates/sections/sectionTitles'
import { PagedPreview } from '@/components/preview/PagedPreview'
import { Button } from '@/components/ui/Button'
import { buildFullBackup, buildSingleResumeBackup, downloadJson } from '@/lib/storage'
import { downloadDocx } from '@/lib/export/docx'
import { CheckerPanel } from '@/components/checker/CheckerPanel'
import { TailorPanel } from '@/components/tailor/TailorPanel'
import { ContentPanel } from './ContentPanel'
import { DesignPanel } from './DesignPanel'

type BuilderTab = 'content' | 'design' | 'tailor' | 'check'

const TABS: { key: BuilderTab; label: string }[] = [
  { key: 'content', label: 'Content' },
  { key: 'design', label: 'Design' },
  { key: 'tailor', label: 'Tailor' },
  { key: 'check', label: 'Check' },
]

export function Builder() {
  const { resumeId } = useParams<{ resumeId: string }>()
  const resume = useResumesStore((s) => s.resumes.find((r) => r.id === resumeId))
  const resumes = useResumesStore((s) => s.resumes)
  const updateResume = useResumesStore((s) => s.updateResume)
  const syncSectionFromProfile = useResumesStore((s) => s.syncSectionFromProfile)
  const syncContactFromProfile = useResumesStore((s) => s.syncContactFromProfile)
  const profile = useProfileStore((s) => s.profile)
  const paperSize = useSettingsStore((s) => s.paperSize)
  const defaultDateFormat = useSettingsStore((s) => s.defaultDateFormat)
  const defaultTemplateId = useSettingsStore((s) => s.defaultTemplateId)
  const lastOpenedResumeId = useSettingsStore((s) => s.lastOpenedResumeId)

  const [tab, setTab] = useState<BuilderTab>('content')
  const [mobilePane, setMobilePane] = useState<'edit' | 'preview'>('edit')
  const [exportOpen, setExportOpen] = useState(false)
  const [syncOpen, setSyncOpen] = useState(false)
  const [pageCount, setPageCount] = useState(1)
  const [activeSection, setActiveSection] = useState<SectionKind | null>(null)
  const [previewDesign, setPreviewDesign] = useState<Resume['design'] | null>(null)

  if (!resume || !resumeId) {
    return (
      <div className="mx-auto max-w-4xl">
        <p className="text-sm text-app-ink-muted">Resume not found.</p>
        <Link to="/resumes" className="mt-2 inline-block text-sm font-medium text-app-accent">
          Back to saved resumes
        </Link>
      </div>
    )
  }

  const currentResume = resume
  const previewResume = previewDesign ? { ...currentResume, design: previewDesign } : currentResume
  const template = getTemplate(previewResume.design.templateId)
  const profileIsNewer = profile.updatedAt > currentResume.updatedAt

  function handleSyncAll() {
    syncContactFromProfile(currentResume.id, profile)
    for (const section of currentResume.sections) {
      syncSectionFromProfile(currentResume.id, section.kind, profile)
    }
  }

  function handleSyncSection(kind: 'contact' | SectionKind) {
    if (kind === 'contact') {
      syncContactFromProfile(currentResume.id, profile)
      return
    }
    syncSectionFromProfile(currentResume.id, kind, profile)
  }

  function handleBriefDetail() {
    updateResume(currentResume.id, (r) => ({
      ...r,
      sections: r.sections.map((section) => ({ ...section, detailLevel: 'brief' })),
    }))
  }

  function openPrint(auto: boolean) {
    window.open(`/print/${currentResume.id}${auto ? '?auto=1' : ''}`, '_blank', 'noopener,noreferrer')
  }

  function exportResumeJson() {
    downloadJson(
      `${currentResume.name || 'resume'}.json`,
      buildSingleResumeBackup(currentResume),
    )
  }

  function exportFullBackup() {
    downloadJson(
      'resume-studio-backup.json',
      buildFullBackup(profile, resumes, {
        paperSize,
        defaultDateFormat,
        defaultTemplateId,
        lastOpenedResumeId,
      }),
    )
  }

  function exportDocx() {
    void downloadDocx(currentResume)
  }

  function applyResumePatch(partial: Partial<Resume>) {
    updateResume(currentResume.id, (r) => ({
      ...r,
      ...partial,
      content: partial.content ?? r.content,
      sections: partial.sections ?? r.sections,
      design: partial.design ?? r.design,
      tailoring: partial.tailoring === undefined ? r.tailoring : partial.tailoring,
    }))
  }

  function dismissFinding(ruleId: string) {
    updateResume(currentResume.id, (r) => ({
      ...r,
      dismissedFindings: [...new Set([...r.dismissedFindings, ruleId])],
    }))
  }

  function goToSection(section: SectionKind) {
    setActiveSection(section)
    setTab('content')
    setMobilePane('edit')
  }

  return (
    <div className="flex min-h-[calc(100vh-2rem)] flex-col lg:h-[calc(100vh-2rem)]">
      <div className="flex items-center justify-between gap-3 border-b border-app-border pb-3">
        <input
          value={resume.name}
          onChange={(e) => updateResume(resume.id, (r) => ({ ...r, name: e.target.value }))}
          className="min-w-0 flex-1 rounded-md border border-transparent bg-transparent px-1 text-lg font-semibold text-app-ink hover:border-app-border focus:border-app-accent focus:outline-none"
        />
        <div className="flex shrink-0 items-center gap-2">
          {profileIsNewer && (
            <button
              type="button"
              onClick={() => setSyncOpen(true)}
              className="flex items-center gap-1.5 rounded-full bg-app-accent-soft px-3 py-1.5 text-xs font-medium text-app-accent hover:bg-app-accent hover:text-white"
            >
              <RefreshCw size={12} />
              Profile has newer info
            </button>
          )}
          <Button size="sm" variant="secondary" onClick={() => setExportOpen(true)}>
            <Download size={14} />
            Export
          </Button>
        </div>
      </div>

      <div className="mt-3 flex gap-2 lg:hidden">
        <Button
          type="button"
          size="sm"
          variant={mobilePane === 'edit' ? 'primary' : 'secondary'}
          onClick={() => setMobilePane('edit')}
        >
          Edit
        </Button>
        <Button
          type="button"
          size="sm"
          variant={mobilePane === 'preview' ? 'primary' : 'secondary'}
          onClick={() => setMobilePane('preview')}
        >
          Preview
        </Button>
      </div>

      <div className="mt-4 flex min-h-0 flex-1 flex-col gap-4 lg:flex-row">
        <div
          className={`w-full shrink-0 flex-col overflow-hidden rounded-xl border border-app-border bg-app-surface lg:flex lg:max-w-sm ${
            mobilePane === 'edit' ? 'flex' : 'hidden'
          }`}
        >
          <div className="flex border-b border-app-border">
            {TABS.map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className={`flex-1 px-3 py-2.5 text-sm font-medium transition-colors ${
                  tab === t.key
                    ? 'border-b-2 border-app-accent text-app-accent'
                    : 'text-app-ink-muted hover:text-app-ink'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            {tab === 'content' && (
              <ContentPanel
                content={resume.content}
                sections={resume.sections}
                activeKind={activeSection}
                onActiveKindChange={setActiveSection}
                jobType={resume.jobType}
                onSectionsChange={(sections) =>
                  updateResume(resume.id, (r) => ({ ...r, sections }))
                }
                onContentChange={(content) =>
                  updateResume(resume.id, (r) => ({
                    ...r,
                    content,
                    sections: reconcileSections({ ...r, content }),
                  }))
                }
              />
            )}
            {tab === 'design' && (
              <DesignPanel
                resume={resume}
                template={getTemplate(resume.design.templateId)}
                onChange={(design) => updateResume(resume.id, (r) => ({ ...r, design }))}
                onPreviewDesign={setPreviewDesign}
              />
            )}
            {tab === 'tailor' && (
              <TailorPanel
                resume={resume}
                onChange={applyResumePatch}
                onGoToContent={() => {
                  setTab('content')
                  setActiveSection('summary')
                }}
              />
            )}
            {tab === 'check' && (
              <CheckerPanel
                resume={resume}
                pageCount={pageCount}
                paperSize={paperSize}
                onApplyFix={applyResumePatch}
                onDismiss={dismissFinding}
                onGoTo={goToSection}
              />
            )}
          </div>
        </div>

        <div
          className={`min-h-[680px] min-w-0 flex-1 overflow-hidden rounded-xl border border-app-border bg-app-surface lg:block ${
            mobilePane === 'preview' ? 'block' : 'hidden'
          }`}
        >
          <PagedPreview
            resume={previewResume}
            template={template}
            paperSize={paperSize}
            onSwitchToCompact={() =>
              updateResume(resume.id, (r) => ({
                ...r,
                design: { ...r.design, density: 'compact' },
              }))
            }
            onUseBriefDetail={handleBriefDetail}
            onOpenChecker={() => {
              setTab('check')
              setMobilePane('edit')
            }}
            onPageCountChange={setPageCount}
          />
        </div>
      </div>

      <Dialog.Root open={exportOpen} onOpenChange={setExportOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/30" />
          <Dialog.Content className="fixed top-1/2 left-1/2 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <Dialog.Title className="text-sm font-semibold text-app-ink">Export</Dialog.Title>
              <Dialog.Close className="text-app-ink-muted hover:text-app-ink">
                <X size={16} />
              </Dialog.Close>
            </div>
            <Dialog.Description className="mt-2 text-sm text-app-ink-muted">
              Export uses the same render path as the preview, so print and PDF stay aligned.
            </Dialog.Description>
            <div className="mt-4 grid gap-2">
              <Button type="button" onClick={() => openPrint(true)}>
                <Download size={14} />
                Save as PDF
              </Button>
              <Button type="button" variant="secondary" onClick={() => openPrint(false)}>
                <Printer size={14} />
                Open print view
              </Button>
              <Button type="button" variant="secondary" onClick={exportResumeJson}>
                <FileJson size={14} />
                JSON - this resume
              </Button>
              <Button type="button" variant="secondary" onClick={exportFullBackup}>
                <FileJson size={14} />
                JSON - full backup
              </Button>
              <Button type="button" variant="secondary" onClick={exportDocx}>
                <FileJson size={14} />
                DOCX - simplified ATS layout
              </Button>
            </div>
            <div className="mt-4 rounded-lg bg-app-surface-subtle p-3 text-xs text-app-ink-muted">
              <p className="flex items-center gap-1.5 font-medium text-app-ink">
                <ShieldCheck size={14} className="text-app-accent" />
                ATS score {template.atsScore}/5
              </p>
              <p className="mt-1">{template.bestUse.join(', ')}</p>
              <p className="mt-2">
                DOCX export uses a simplified ATS-safe layout, not the visual template design.
              </p>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <Dialog.Root open={syncOpen} onOpenChange={setSyncOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/30" />
          <Dialog.Content className="fixed top-1/2 left-1/2 w-full max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <Dialog.Title className="text-sm font-semibold text-app-ink">
                Sync from profile
              </Dialog.Title>
              <Dialog.Close className="text-app-ink-muted hover:text-app-ink">
                <X size={16} />
              </Dialog.Close>
            </div>
            <Dialog.Description className="mt-2 text-sm text-app-ink-muted">
              Pull newer profile content into this resume snapshot. Existing edits in that section
              are replaced.
            </Dialog.Description>
            <div className="mt-4 max-h-80 space-y-2 overflow-auto">
              <SyncRow label="Contact and target role" onSync={() => handleSyncSection('contact')} />
              {resume.sections.map((section) => (
                <SyncRow
                  key={section.kind}
                  label={sectionTitle(section.kind, resume.content)}
                  onSync={() => handleSyncSection(section.kind)}
                />
              ))}
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <Button type="button" variant="secondary" onClick={handleSyncAll}>
                Sync all
              </Button>
              <Button type="button" variant="ghost" onClick={() => setSyncOpen(false)}>
                Done
              </Button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  )
}

function SyncRow({ label, onSync }: { label: string; onSync: () => void }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-lg border border-app-border px-3 py-2">
      <span className="text-sm font-medium text-app-ink">{label}</span>
      <Button type="button" size="sm" variant="secondary" onClick={onSync}>
        Sync
      </Button>
    </div>
  )
}
