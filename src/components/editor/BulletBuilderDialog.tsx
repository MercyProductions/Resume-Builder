import { useMemo, useState } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'
import type { JobType } from '@/types'
import type { BulletTone } from '@/data/verbBanks'
import { VERB_BANKS } from '@/data/verbBanks'
import {
  buildBulletFromSlots,
  examplesForJobType,
  suggestBulletRewrites,
  type BulletSlots,
} from '@/lib/analysis/bulletBuilder'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Textarea } from '@/components/ui/Textarea'
import { SegmentedControl } from '@/components/ui/SegmentedControl'

interface BulletBuilderDialogProps {
  open: boolean
  text: string
  jobType: JobType
  onOpenChange: (open: boolean) => void
  onAccept: (text: string) => void
}

const TONES: BulletTone[] = [
  'simple',
  'professional',
  'healthcare',
  'technical',
  'leadership',
  'achievement',
]
const MODES: Array<'rewrite' | 'build'> = ['rewrite', 'build']

export function BulletBuilderDialog({
  open,
  text,
  jobType,
  onOpenChange,
  onAccept,
}: BulletBuilderDialogProps) {
  const [mode, setMode] = useState<'rewrite' | 'build'>('rewrite')
  const [tone, setTone] = useState<BulletTone>('professional')
  const [draft, setDraft] = useState(text)
  const [slots, setSlots] = useState<BulletSlots>({
    actionVerb: VERB_BANKS.professional.improved[0]!,
    what: '',
    context: '',
    outcome: '',
  })

  const rewrites = useMemo(() => suggestBulletRewrites(text, tone), [text, tone])
  const builtBullet = buildBulletFromSlots(slots)
  const examples = examplesForJobType(jobType)

  function accept(value: string) {
    onAccept(value)
    onOpenChange(false)
  }

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/30" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-full max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-xl bg-white p-5 shadow-xl">
          <div className="flex items-center justify-between">
            <Dialog.Title className="text-sm font-semibold text-app-ink">Improve bullet</Dialog.Title>
            <Dialog.Close className="text-app-ink-muted hover:text-app-ink">
              <X size={16} />
            </Dialog.Close>
          </div>
          <Dialog.Description className="mt-2 text-sm text-app-ink-muted">
            Suggestions reword what you wrote. Edit before accepting.
          </Dialog.Description>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <SegmentedControl value={mode} options={MODES} onChange={setMode} />
            <select
              value={tone}
              onChange={(e) => setTone(e.target.value as BulletTone)}
              className="mt-2 rounded-lg border border-app-border px-3 py-2 text-sm text-app-ink"
            >
              {TONES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {mode === 'rewrite' ? (
            <div className="mt-5 space-y-3">
              <Textarea rows={3} value={draft} onChange={(e) => setDraft(e.target.value)} />
              <Button size="sm" onClick={() => accept(draft)}>
                Accept edited bullet
              </Button>
              <div className="grid gap-2">
                {rewrites.map((rewrite) => (
                  <button
                    key={`${rewrite.label}-${rewrite.text}`}
                    type="button"
                    onClick={() => setDraft(rewrite.text)}
                    className="rounded-lg border border-app-border p-3 text-left text-sm hover:bg-app-surface-subtle"
                  >
                    <span className="block font-medium text-app-ink">{rewrite.label}</span>
                    <span className="mt-1 block text-app-ink-muted">{rewrite.text}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-5 grid gap-4 lg:grid-cols-[1fr_0.8fr]">
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-app-ink">Action verb</label>
                  <select
                    value={slots.actionVerb}
                    onChange={(e) => setSlots({ ...slots, actionVerb: e.target.value })}
                    className="mt-1.5 w-full rounded-lg border border-app-border px-3 py-2 text-sm text-app-ink"
                  >
                    {Object.values(VERB_BANKS[tone])
                      .flat()
                      .map((verb) => (
                        <option key={verb} value={capitalize(verb)}>
                          {capitalize(verb)}
                        </option>
                      ))}
                  </select>
                </div>
                <Input
                  value={slots.what}
                  onChange={(e) => setSlots({ ...slots, what: e.target.value })}
                  placeholder="what you did"
                />
                <Input
                  value={slots.context}
                  onChange={(e) => setSlots({ ...slots, context: e.target.value })}
                  placeholder="context or scale"
                />
                <Input
                  value={slots.outcome}
                  onChange={(e) => setSlots({ ...slots, outcome: e.target.value })}
                  placeholder="outcome"
                />
                <div className="rounded-lg bg-app-surface-subtle p-3 text-sm text-app-ink">
                  {builtBullet}
                </div>
                <Button size="sm" onClick={() => accept(builtBullet)}>
                  Accept built bullet
                </Button>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-app-ink-muted">
                  Examples
                </p>
                <div className="mt-2 space-y-2">
                  {examples.map((example) => (
                    <button
                      key={example}
                      type="button"
                      onClick={() => {
                        setDraft(example)
                        setMode('rewrite')
                      }}
                      className="w-full rounded-lg border border-app-border p-3 text-left text-xs text-app-ink-muted hover:bg-app-surface-subtle"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1)
}
