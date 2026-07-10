import { useRef, useState } from 'react'
import { Download, RotateCcw, Trash2, Upload } from 'lucide-react'
import type { AppSettings } from '@/types'
import { useProfileStore } from '@/lib/store/useProfileStore'
import { useResumesStore } from '@/lib/store/useResumesStore'
import { useSettingsStore } from '@/lib/store/useSettingsStore'
import {
  buildFullBackup,
  describeImport,
  downloadJson,
  parseResumeStudioJson,
  type ParsedImport,
} from '@/lib/storage'
import { TEMPLATE_LIST } from '@/templates/registry'
import { Button } from '@/components/ui/Button'

export function Settings() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [importPreview, setImportPreview] = useState<ParsedImport | null>(null)
  const [importError, setImportError] = useState('')

  const profile = useProfileStore((s) => s.profile)
  const resetProfile = useProfileStore((s) => s.resetProfile)
  const replaceProfile = useProfileStore((s) => s.replaceProfile)
  const resumes = useResumesStore((s) => s.resumes)
  const setResumes = useResumesStore((s) => s.setResumes)
  const mergeResumes = useResumesStore((s) => s.mergeResumes)
  const clearResumes = useResumesStore((s) => s.clearResumes)
  const paperSize = useSettingsStore((s) => s.paperSize)
  const setPaperSize = useSettingsStore((s) => s.setPaperSize)
  const defaultDateFormat = useSettingsStore((s) => s.defaultDateFormat)
  const setDefaultDateFormat = useSettingsStore((s) => s.setDefaultDateFormat)
  const defaultTemplateId = useSettingsStore((s) => s.defaultTemplateId)
  const setDefaultTemplateId = useSettingsStore((s) => s.setDefaultTemplateId)
  const lastOpenedResumeId = useSettingsStore((s) => s.lastOpenedResumeId)
  const setSettings = useSettingsStore((s) => s.setSettings)
  const resetSettings = useSettingsStore((s) => s.resetSettings)

  const settings: AppSettings = {
    paperSize,
    defaultDateFormat,
    defaultTemplateId,
    lastOpenedResumeId,
  }

  function exportBackup() {
    downloadJson('resume-studio-backup.json', buildFullBackup(profile, resumes, settings))
  }

  async function handleImportFile(file: File | undefined) {
    if (!file) return
    setImportError('')
    try {
      setImportPreview(parseResumeStudioJson(await file.text()))
    } catch (err) {
      setImportPreview(null)
      setImportError(err instanceof Error ? err.message : "This file doesn't look valid.")
    } finally {
      if (fileInputRef.current) fileInputRef.current.value = ''
    }
  }

  function applyImport(mode: 'merge' | 'replace') {
    if (!importPreview) return

    if (importPreview.kind === 'resume') {
      mergeResumes([importPreview.backup.resume])
      setImportPreview(null)
      return
    }

    const backup = importPreview.backup
    replaceProfile(backup.profile)
    setSettings(backup.settings)
    if (mode === 'replace') {
      setResumes(backup.resumes)
    } else {
      mergeResumes(backup.resumes)
    }
    setImportPreview(null)
  }

  function resetAllData() {
    if (!window.confirm('Reset all Resume Studio data on this browser? Export a backup first if you need it.')) {
      return
    }
    resetProfile()
    clearResumes()
    resetSettings()
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-semibold text-app-ink">Settings</h1>
      <p className="mt-1 text-sm text-app-ink-muted">
        Defaults for new resumes, paper size, and local backup tools.
      </p>

      <section className="mt-6 rounded-xl border border-app-border bg-app-surface p-5">
        <h2 className="text-sm font-semibold text-app-ink">Resume defaults</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-app-ink">Paper size</label>
            <select
              className="mt-1.5 w-full rounded-lg border border-app-border px-3 py-2 text-sm"
              value={paperSize}
              onChange={(e) => setPaperSize(e.target.value as AppSettings['paperSize'])}
            >
              <option value="letter">US Letter</option>
              <option value="a4">A4</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-app-ink">Default date format</label>
            <select
              className="mt-1.5 w-full rounded-lg border border-app-border px-3 py-2 text-sm"
              value={defaultDateFormat}
              onChange={(e) =>
                setDefaultDateFormat(e.target.value as AppSettings['defaultDateFormat'])
              }
            >
              <option value="MMM YYYY">Jun 2024</option>
              <option value="MM/YYYY">06/2024</option>
              <option value="YYYY">2024</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-app-ink">Default template</label>
            <select
              className="mt-1.5 w-full rounded-lg border border-app-border px-3 py-2 text-sm"
              value={defaultTemplateId}
              onChange={(e) => setDefaultTemplateId(e.target.value)}
            >
              {TEMPLATE_LIST.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="mt-5 rounded-xl border border-app-border bg-app-surface p-5">
        <h2 className="text-sm font-semibold text-app-ink">Backup and restore</h2>
        <p className="mt-1 text-sm text-app-ink-muted">
          Everything stays local in this browser. Export a backup before clearing data.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button type="button" variant="secondary" onClick={exportBackup}>
            <Download size={14} />
            Export full backup
          </Button>
          <Button type="button" variant="secondary" onClick={() => fileInputRef.current?.click()}>
            <Upload size={14} />
            Import JSON
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => void handleImportFile(e.target.files?.[0])}
          />
        </div>

        {importError && (
          <p className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            {importError}
          </p>
        )}

        {importPreview && (
          <div className="mt-4 rounded-lg border border-app-border bg-app-surface-subtle p-4">
            <p className="text-sm font-medium text-app-ink">Ready to import</p>
            <p className="mt-1 text-sm text-app-ink-muted">{describeImport(importPreview)}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Button size="sm" onClick={() => applyImport('merge')}>
                Merge
              </Button>
              {importPreview.kind === 'full' && (
                <Button size="sm" variant="secondary" onClick={() => applyImport('replace')}>
                  Replace all
                </Button>
              )}
              <Button size="sm" variant="ghost" onClick={() => setImportPreview(null)}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </section>

      <section className="mt-5 rounded-xl border border-red-200 bg-white p-5">
        <h2 className="text-sm font-semibold text-red-700">Reset data</h2>
        <p className="mt-1 text-sm text-app-ink-muted">
          Clears the profile, saved resumes, and app defaults from local storage.
        </p>
        <Button type="button" variant="secondary" className="mt-4 text-red-700" onClick={resetAllData}>
          <Trash2 size={14} />
          Reset all data
        </Button>
        <Button type="button" variant="ghost" className="mt-4 ml-2" onClick={exportBackup}>
          <RotateCcw size={14} />
          Backup first
        </Button>
      </section>
    </div>
  )
}
