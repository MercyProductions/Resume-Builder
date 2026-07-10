import { useEffect, useState } from 'react'
import { AlertTriangle, Download, X } from 'lucide-react'
import { useProfileStore } from '@/lib/store/useProfileStore'
import { useResumesStore } from '@/lib/store/useResumesStore'
import { useSettingsStore } from '@/lib/store/useSettingsStore'
import { buildFullBackup, downloadJson, quotaExceededBus, storageCorruptionBus } from '@/lib/storage'

type StorageIssue = 'quota' | 'corrupt' | null

export function StorageHealthBanner() {
  const [issue, setIssue] = useState<StorageIssue>(null)
  const profile = useProfileStore((s) => s.profile)
  const resumes = useResumesStore((s) => s.resumes)
  const paperSize = useSettingsStore((s) => s.paperSize)
  const defaultDateFormat = useSettingsStore((s) => s.defaultDateFormat)
  const defaultTemplateId = useSettingsStore((s) => s.defaultTemplateId)
  const lastOpenedResumeId = useSettingsStore((s) => s.lastOpenedResumeId)

  useEffect(() => {
    const quota = () => setIssue('quota')
    const corrupt = () => setIssue('corrupt')
    quotaExceededBus.addEventListener('quota-exceeded', quota)
    storageCorruptionBus.addEventListener('storage-corrupt', corrupt)
    return () => {
      quotaExceededBus.removeEventListener('quota-exceeded', quota)
      storageCorruptionBus.removeEventListener('storage-corrupt', corrupt)
    }
  }, [])

  if (!issue) return null

  function exportBackup() {
    downloadJson(
      'resume-studio-safety-backup.json',
      buildFullBackup(profile, resumes, {
        paperSize,
        defaultDateFormat,
        defaultTemplateId,
        lastOpenedResumeId,
      }),
    )
  }

  return (
    <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-sm text-amber-900">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <span className="flex items-center gap-2">
          <AlertTriangle size={16} />
          {issue === 'quota'
            ? 'Storage is full. Export a backup and remove old resumes.'
            : 'Stored data could not be read and may have been reset.'}
        </span>
        <span className="flex items-center gap-2">
          <button type="button" className="flex items-center gap-1 font-medium" onClick={exportBackup}>
            <Download size={14} />
            Backup
          </button>
          <button type="button" aria-label="Dismiss" title="Dismiss" onClick={() => setIssue(null)}>
            <X size={16} />
          </button>
        </span>
      </div>
    </div>
  )
}
