import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import * as DropdownMenu from '@radix-ui/react-dropdown-menu'
import { FolderOpen, MoreVertical, Copy, Pencil, ShieldCheck, Trash2 } from 'lucide-react'
import { useResumesStore } from '@/lib/store/useResumesStore'
import { useSettingsStore } from '@/lib/store/useSettingsStore'
import { getTemplate } from '@/templates/registry'
import { JOB_TYPE_LABELS } from '@/data/sectionOrders'
import { estimateResumePageCount } from '@/lib/export/pageMetrics'
import { TemplateThumbnail } from '@/components/gallery/TemplateThumbnail'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'

const menuItemClass =
  'flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm text-app-ink outline-none hover:bg-app-surface-subtle'

const dateFormatter = new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric' })

export function SavedResumes() {
  const resumes = useResumesStore((s) => s.resumes)
  const removeResume = useResumesStore((s) => s.removeResume)
  const duplicateResume = useResumesStore((s) => s.duplicateResume)
  const renameResume = useResumesStore((s) => s.renameResume)
  const createAtsVersion = useResumesStore((s) => s.createAtsVersion)
  const paperSize = useSettingsStore((s) => s.paperSize)
  const navigate = useNavigate()
  const [renamingId, setRenamingId] = useState<string | null>(null)
  const [draftName, setDraftName] = useState('')

  function startRename(id: string, currentName: string) {
    setRenamingId(id)
    setDraftName(currentName)
  }

  function commitRename() {
    if (renamingId && draftName.trim() !== '') {
      renameResume(renamingId, draftName.trim())
    }
    setRenamingId(null)
  }

  function handleDelete(id: string, name: string) {
    if (window.confirm(`Delete "${name}"? This can't be undone.`)) {
      removeResume(id)
    }
  }

  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-2xl font-semibold text-app-ink">Saved Resumes</h1>
      <p className="mt-1 text-sm text-app-ink-muted">
        Create as many versions as you need from the same profile.
      </p>

      {resumes.length === 0 ? (
        <div className="mt-8">
          <EmptyState
            icon={FolderOpen}
            title="No resumes yet"
            description="Create your first resume by picking a target job type, a creative level, and a template."
            action={
              <Link to="/resumes/new">
                <Button>Create a resume</Button>
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resumes.map((resume) => {
            const template = getTemplate(resume.design.templateId)
            const pageCount = estimateResumePageCount(resume, paperSize)
            return (
              <div key={resume.id} className="rounded-xl border border-app-border bg-app-surface p-4">
                <Link
                  to={`/builder/${resume.id}`}
                  className="flex justify-center rounded-lg bg-app-surface-subtle p-3"
                >
                  <TemplateThumbnail resume={resume} template={template} scale={0.22} />
                </Link>
                <div className="mt-3 flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    {renamingId === resume.id ? (
                      <input
                        autoFocus
                        value={draftName}
                        onChange={(e) => setDraftName(e.target.value)}
                        onBlur={commitRename}
                        onKeyDown={(e) => e.key === 'Enter' && commitRename()}
                        className="w-full rounded border border-app-border px-1.5 py-0.5 text-sm font-medium"
                      />
                    ) : (
                      <Link
                        to={`/builder/${resume.id}`}
                        className="block truncate text-sm font-medium text-app-ink hover:text-app-accent"
                      >
                        {resume.name}
                      </Link>
                    )}
                    <p className="mt-0.5 text-xs text-app-ink-muted">
                      {JOB_TYPE_LABELS[resume.jobType]} / {template.name}
                    </p>
                    <p className="mt-1 text-xs text-app-ink-muted">
                      {pageCount} page{pageCount === 1 ? '' : 's'} estimated / Updated{' '}
                      {dateFormatter.format(new Date(resume.updatedAt))}
                    </p>
                  </div>
                  <DropdownMenu.Root>
                    <DropdownMenu.Trigger asChild>
                      <button
                        className="shrink-0 rounded-md p-1 text-app-ink-muted hover:bg-app-surface-subtle hover:text-app-ink"
                        aria-label="Resume actions"
                        title="Resume actions"
                      >
                        <MoreVertical size={16} />
                      </button>
                    </DropdownMenu.Trigger>
                    <DropdownMenu.Portal>
                      <DropdownMenu.Content
                        align="end"
                        className="min-w-[180px] rounded-lg border border-app-border bg-white p-1 shadow-lg"
                      >
                        <DropdownMenu.Item
                          onSelect={() => navigate(`/builder/${resume.id}`)}
                          className={menuItemClass}
                        >
                          Open
                        </DropdownMenu.Item>
                        <DropdownMenu.Item
                          onSelect={() => startRename(resume.id, resume.name)}
                          className={menuItemClass}
                        >
                          <Pencil size={14} /> Rename
                        </DropdownMenu.Item>
                        <DropdownMenu.Item
                          onSelect={() => duplicateResume(resume.id)}
                          className={menuItemClass}
                        >
                          <Copy size={14} /> Duplicate
                        </DropdownMenu.Item>
                        {resume.design.templateId !== 'atlas' && (
                          <DropdownMenu.Item
                            onSelect={() => createAtsVersion(resume.id)}
                            className={menuItemClass}
                          >
                            <ShieldCheck size={14} /> Create ATS version
                          </DropdownMenu.Item>
                        )}
                        <DropdownMenu.Separator className="my-1 h-px bg-app-border" />
                        <DropdownMenu.Item
                          onSelect={() => handleDelete(resume.id, resume.name)}
                          className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm text-red-600 outline-none hover:bg-red-50"
                        >
                          <Trash2 size={14} /> Delete
                        </DropdownMenu.Item>
                      </DropdownMenu.Content>
                    </DropdownMenu.Portal>
                  </DropdownMenu.Root>
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
