import type { ContactInfo } from '@/types'
import type { TemplateDefinition } from '@/types'

interface HeaderBlockProps {
  contact: ContactInfo
  headerStyle: TemplateDefinition['headerStyle']
}

interface ContactPart {
  key: string
  label: string
  href?: string
}

function normalizeExternalUrl(url: string): string {
  const trimmed = url.trim()
  if (!trimmed) return ''
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return ''
  return `https://${trimmed}`
}

function phoneHref(phone: string): string {
  const dialable = phone.replace(/[^\d+]/g, '')
  return dialable ? `tel:${dialable}` : ''
}

function ContactLine({ contact }: { contact: ContactInfo }) {
  const parts: ContactPart[] = [
    contact.location.trim()
      ? { key: 'location', label: contact.location.trim() }
      : null,
    contact.phone.trim()
      ? { key: 'phone', label: contact.phone.trim(), href: phoneHref(contact.phone) }
      : null,
    contact.email.trim()
      ? { key: 'email', label: contact.email.trim(), href: `mailto:${contact.email.trim()}` }
      : null,
    ...contact.links.map((link) => ({
      key: link.id,
      label: (link.label || link.url).trim(),
      href: normalizeExternalUrl(link.url),
    })),
  ].filter((part): part is ContactPart => Boolean(part?.label))

  return (
    <p className="r-contact-line">
      {parts.map((part, i) => (
        <span key={part.key}>
          {i > 0 && <span className="r-contact-sep"> · </span>}
          {part.href ? (
            <a className="r-contact-link" href={part.href}>
              {part.label}
            </a>
          ) : (
            part.label
          )}
        </span>
      ))}
    </p>
  )
}

export function HeaderBlock({ contact, headerStyle }: HeaderBlockProps) {
  return (
    <header className="r-header" data-header-style={headerStyle}>
      <h1 className="r-name">{contact.fullName || 'Your Name'}</h1>
      {contact.jobTitle && <p className="r-job-title">{contact.jobTitle}</p>}
      <ContactLine contact={contact} />
    </header>
  )
}
