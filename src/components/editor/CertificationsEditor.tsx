import type { CertificationItem } from '@/types'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'
import { MonthField } from './MonthField'
import { SortableList } from './SortableList'
import { newId } from '@/lib/utils/ids'
import { compareYearMonth, todayYearMonth } from '@/lib/utils/dates'

interface CertificationsEditorProps {
  items: CertificationItem[]
  onChange: (items: CertificationItem[]) => void
}

export function CertificationsEditor({ items, onChange }: CertificationsEditorProps) {
  function updateItem(id: string, patch: Partial<CertificationItem>) {
    onChange(items.map((i) => (i.id === id ? { ...i, ...patch } : i)))
  }

  return (
    <SortableList
      items={items}
      onChange={onChange}
      addLabel="Add certification"
      emptyLabel="No certifications added yet."
      onAdd={() =>
        onChange([
          ...items,
          { id: newId(), name: '', issuer: '', issueDate: null, expiryDate: null, credentialId: '' },
        ])
      }
      renderItem={(item) => {
        const expired =
          item.expiryDate !== null && compareYearMonth(item.expiryDate, todayYearMonth()) < 0
        return (
          <div className="flex flex-col gap-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Certification name">
                <Input
                  value={item.name}
                  onChange={(e) => updateItem(item.id, { name: e.target.value })}
                  placeholder="Basic Life Support (BLS)"
                />
              </Field>
              <Field label="Issuer">
                <Input
                  value={item.issuer}
                  onChange={(e) => updateItem(item.id, { issuer: e.target.value })}
                  placeholder="American Heart Association"
                />
              </Field>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <MonthField
                label="Issue date"
                value={item.issueDate}
                onChange={(v) => updateItem(item.id, { issueDate: v })}
              />
              <MonthField
                label="Expiry date"
                value={item.expiryDate}
                onChange={(v) => updateItem(item.id, { expiryDate: v })}
              />
            </div>
            {expired && (
              <p className="text-xs text-amber-600">
                This certification has expired — renew it or remove it.
              </p>
            )}
            <Field label="Credential ID" hint="Optional.">
              <Input
                value={item.credentialId}
                onChange={(e) => updateItem(item.id, { credentialId: e.target.value })}
              />
            </Field>
          </div>
        )
      }}
    />
  )
}
