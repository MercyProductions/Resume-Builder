import type { ContactInfo, ContactLink } from '@/types'
import { Field } from '@/components/ui/Field'
import { Input } from '@/components/ui/Input'
import { SortableList } from './SortableList'
import { newId } from '@/lib/utils/ids'

interface ContactEditorProps {
  contact: ContactInfo
  onChange: (contact: ContactInfo) => void
}

const LINK_KINDS: { value: ContactLink['kind']; label: string }[] = [
  { value: 'linkedin', label: 'LinkedIn' },
  { value: 'portfolio', label: 'Portfolio' },
  { value: 'github', label: 'GitHub' },
  { value: 'other', label: 'Other' },
]

function isValidEmail(email: string) {
  return email === '' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function ContactEditor({ contact, onChange }: ContactEditorProps) {
  function set<K extends keyof ContactInfo>(key: K, value: ContactInfo[K]) {
    onChange({ ...contact, [key]: value })
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name">
          <Input
            value={contact.fullName}
            onChange={(e) => set('fullName', e.target.value)}
            placeholder="Maria Alvarez"
          />
        </Field>
        <Field label="Target job title">
          <Input
            value={contact.jobTitle}
            onChange={(e) => set('jobTitle', e.target.value)}
            placeholder="Registered Nurse"
          />
        </Field>
        <Field label="Phone">
          <Input
            value={contact.phone}
            onChange={(e) => set('phone', e.target.value)}
            placeholder="(614) 555-0148"
          />
        </Field>
        <Field
          label="Email"
          warning={!isValidEmail(contact.email) ? "This doesn't look like a valid email." : undefined}
        >
          <Input
            type="email"
            value={contact.email}
            onChange={(e) => set('email', e.target.value)}
            placeholder="you@email.com"
          />
        </Field>
        <Field label="Location" hint="City, State — avoid a full street address." className="sm:col-span-2">
          <Input
            value={contact.location}
            onChange={(e) => set('location', e.target.value)}
            placeholder="Columbus, OH"
          />
        </Field>
      </div>

      <div>
        <h3 className="text-sm font-medium text-app-ink">Links</h3>
        <p className="mt-0.5 text-xs text-app-ink-muted">LinkedIn, portfolio, GitHub, or anything else worth linking.</p>
        <div className="mt-2">
          <SortableList
            items={contact.links}
            onChange={(links) => set('links', links)}
            addLabel="Add a link"
            emptyLabel="No links added yet."
            onAdd={() =>
              set('links', [...contact.links, { id: newId(), kind: 'linkedin', label: '', url: '' }])
            }
            renderItem={(link) => (
              <div className="grid gap-2 sm:grid-cols-[140px_1fr]">
                <select
                  value={link.kind}
                  onChange={(e) =>
                    set(
                      'links',
                      contact.links.map((l) =>
                        l.id === link.id ? { ...l, kind: e.target.value as ContactLink['kind'] } : l,
                      ),
                    )
                  }
                  className="rounded-lg border border-app-border px-2 py-2 text-sm text-app-ink focus:border-app-accent focus:outline-none focus:ring-1 focus:ring-app-accent"
                >
                  {LINK_KINDS.map((k) => (
                    <option key={k.value} value={k.value}>
                      {k.label}
                    </option>
                  ))}
                </select>
                <Input
                  value={link.url}
                  onChange={(e) =>
                    set(
                      'links',
                      contact.links.map((l) =>
                        l.id === link.id
                          ? { ...l, url: e.target.value, label: l.label || e.target.value }
                          : l,
                      ),
                    )
                  }
                  placeholder="https://linkedin.com/in/you"
                />
              </div>
            )}
          />
        </div>
      </div>
    </div>
  )
}
