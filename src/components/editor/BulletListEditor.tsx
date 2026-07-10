import { useState } from 'react'
import { Wand2 } from 'lucide-react'
import type { Bullet } from '@/types'
import type { JobType } from '@/types'
import { SortableList } from './SortableList'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { BulletBuilderDialog } from './BulletBuilderDialog'
import { newId } from '@/lib/utils/ids'

interface BulletListEditorProps {
  bullets: Bullet[]
  onChange: (bullets: Bullet[]) => void
  jobType?: JobType
  addLabel?: string
  placeholder?: string
}

export function BulletListEditor({
  bullets,
  onChange,
  jobType = 'nursing',
  addLabel = 'Add bullet',
  placeholder = 'Describe what you did and the result...',
}: BulletListEditorProps) {
  const [activeBullet, setActiveBullet] = useState<Bullet | null>(null)
  const [undo, setUndo] = useState<{ id: string; previous: string } | null>(null)

  function updateBullet(id: string, text: string) {
    onChange(bullets.map((b) => (b.id === id ? { ...b, text } : b)))
  }

  function acceptImprovedBullet(text: string) {
    if (!activeBullet) return
    setUndo({ id: activeBullet.id, previous: activeBullet.text })
    updateBullet(activeBullet.id, text)
  }

  function undoImprovement() {
    if (!undo) return
    updateBullet(undo.id, undo.previous)
    setUndo(null)
  }

  return (
    <>
      <SortableList
        items={bullets}
        onChange={onChange}
        addLabel={addLabel}
        emptyLabel="No bullets yet."
        onAdd={() => onChange([...bullets, { id: newId(), text: '' }])}
        renderItem={(bullet) => (
          <div>
            <Textarea
              value={bullet.text}
              onChange={(e) => updateBullet(bullet.id, e.target.value)}
              rows={2}
              placeholder={placeholder}
            />
            <div className="mt-2 flex items-center justify-between gap-2">
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => setActiveBullet(bullet)}
              >
                <Wand2 size={14} />
                Improve
              </Button>
            </div>
          </div>
        )}
      />
      {undo && (
        <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-app-border bg-app-surface-subtle px-3 py-2 text-xs text-app-ink-muted">
          <span>Bullet updated.</span>
          <button type="button" className="font-medium text-app-accent" onClick={undoImprovement}>
            Undo
          </button>
        </div>
      )}
      {activeBullet && (
        <BulletBuilderDialog
          open={activeBullet !== null}
          text={activeBullet.text}
          jobType={jobType}
          onOpenChange={(open) => !open && setActiveBullet(null)}
          onAccept={acceptImprovedBullet}
        />
      )}
    </>
  )
}
