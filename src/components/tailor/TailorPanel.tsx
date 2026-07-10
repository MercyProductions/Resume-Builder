import { useMemo, useState } from 'react'
import { Plus, Search, XCircle } from 'lucide-react'
import type { KeywordHit, KeywordReport, Resume } from '@/types'
import { analyzeJobDescription } from '@/lib/analysis/keywords'
import { newId } from '@/lib/utils/ids'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'

interface TailorPanelProps {
  resume: Resume
  onChange: (partial: Partial<Resume>) => void
  onGoToContent: () => void
}

export function TailorPanel({ resume, onChange, onGoToContent }: TailorPanelProps) {
  const tailoring = resume.tailoring
  const [jobDescription, setJobDescription] = useState(tailoring?.jobDescription ?? '')
  const [jobTitle, setJobTitle] = useState(tailoring?.jobTitle ?? '')
  const [company, setCompany] = useState(tailoring?.company ?? '')
  const [notMine, setNotMine] = useState<string[]>([])
  const [note, setNote] = useState('')

  const report = tailoring?.keywordReport ?? null
  const categoryCounts = useMemo(() => summarizeCategories(report), [report])
  const summarySuggestion = useMemo(() => buildSummarySuggestion(resume, report, jobTitle), [resume, report, jobTitle])

  function analyze() {
    const keywordReport = analyzeJobDescription(jobDescription, resume)
    onChange({
      tailoring: {
        jobDescription,
        jobTitle,
        company,
        analyzedAt: Date.now(),
        keywordReport,
      },
    })
  }

  function addToSkills(hit: KeywordHit) {
    const exists = resume.content.skills.some((group) =>
      group.skills.some((skill) => skill.toLowerCase() === hit.keyword.toLowerCase()),
    )
    if (exists) return
    const groups = resume.content.skills
    const tailoredIndex = groups.findIndex((group) => group.label === 'Tailored Keywords')
    const nextGroups =
      tailoredIndex >= 0
        ? groups.map((group, index) =>
            index === tailoredIndex ? { ...group, skills: [...group.skills, hit.keyword] } : group,
          )
        : [
            ...groups,
            { id: newId(), label: 'Tailored Keywords', skills: [hit.keyword] },
          ]
    onChange({ content: { ...resume.content, skills: nextGroups } })
  }

  function findRelated(hit: KeywordHit) {
    const text = resume.content.experience
      .flatMap((item) => item.bullets.map((bullet) => bullet.text))
      .find((bullet) => hit.keyword.split(/\s+/).some((part) => bullet.toLowerCase().includes(part)))
    setNote(
      text
        ? `Possible related bullet: ${text}`
        : `No close bullet found for "${hit.keyword}". Add it only if it is true.`,
    )
  }

  function acceptSummary() {
    if (!summarySuggestion) return
    onChange({ content: { ...resume.content, summary: summarySuggestion } })
    onGoToContent()
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-3">
        <Input value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} placeholder="Job title" />
        <Input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company" />
        <Textarea
          rows={8}
          value={jobDescription}
          onChange={(e) => setJobDescription(e.target.value)}
          placeholder="Paste the job description..."
        />
        <Button type="button" disabled={jobDescription.trim().length < 20} onClick={analyze}>
          Analyze keywords
        </Button>
      </div>

      {report && (
        <>
          <section className="rounded-xl border border-app-border bg-app-surface p-4">
            <h3 className="text-sm font-semibold text-app-ink">
              You match {report.matched.length} of {report.matched.length + report.missing.length} keywords
            </h3>
            <div className="mt-3 space-y-2">
              {categoryCounts.map((entry) => (
                <div key={entry.category}>
                  <div className="mb-1 flex justify-between text-xs text-app-ink-muted">
                    <span>{entry.category}</span>
                    <span>{entry.matched}/{entry.total}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-app-surface-subtle">
                    <div
                      className="h-full rounded-full bg-app-accent"
                      style={{ width: `${entry.total === 0 ? 0 : (entry.matched / entry.total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-app-ink">Missing keywords</h3>
            <div className="mt-2 space-y-2">
              {report.missing.slice(0, 12).map((hit) => (
                <div key={hit.keyword} className="rounded-xl border border-app-border bg-white p-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-app-ink">{hit.keyword}</p>
                      <p className="text-xs text-app-ink-muted">
                        {hit.category} / mentioned {hit.jdCount} time{hit.jdCount === 1 ? '' : 's'}
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button size="sm" variant="secondary" onClick={() => addToSkills(hit)}>
                      <Plus size={14} />
                      Add to skills
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => findRelated(hit)}>
                      <Search size={14} />
                      Find related
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setNotMine((items) => [...new Set([...items, hit.keyword])])}
                    >
                      <XCircle size={14} />
                      I don't have this
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            {note && (
              <p className="mt-3 rounded-lg border border-app-border bg-app-surface-subtle p-3 text-xs text-app-ink-muted">
                {note}
              </p>
            )}
            {notMine.length > 0 && (
              <p className="mt-3 text-xs text-app-ink-muted">
                Be ready to address: {notMine.join(', ')}
              </p>
            )}
          </section>

          {summarySuggestion && (
            <section className="rounded-xl border border-app-border bg-app-surface p-4">
              <h3 className="text-sm font-semibold text-app-ink">Summary suggestion</h3>
              <p className="mt-2 text-sm text-app-ink-muted">{summarySuggestion}</p>
              <Button size="sm" className="mt-3" onClick={acceptSummary}>
                Accept summary
              </Button>
            </section>
          )}
        </>
      )}

      <p className="rounded-lg bg-app-surface-subtle p-3 text-xs text-app-ink-muted">
        Suggestions only reword what is already true in your profile. Nothing is invented.
      </p>
    </div>
  )
}

function summarizeCategories(report: KeywordReport | null) {
  if (!report) return []
  const all = [...report.matched, ...report.missing]
  const categories = new Map<string, { category: string; matched: number; total: number }>()
  for (const hit of all) {
    const entry = categories.get(hit.category) ?? { category: hit.category, matched: 0, total: 0 }
    entry.total += 1
    if (hit.foundIn.length > 0) entry.matched += 1
    categories.set(hit.category, entry)
  }
  return [...categories.values()].sort((a, b) => b.total - a.total)
}

function buildSummarySuggestion(resume: Resume, report: KeywordReport | null, jobTitle: string): string {
  if (!report || report.matched.length === 0) return ''
  const role = jobTitle.trim() || resume.content.targetRole || resume.content.contact.jobTitle || 'Professional'
  const keywords = report.matched.slice(0, 3).map((hit) => hit.keyword).join(', ')
  return `${role} with experience in ${keywords}. Brings hands-on background across ${resume.jobType.replace('-', ' ')} settings and a record of clear, accurate work.`
}
