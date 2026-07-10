import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { ContactInfo } from '@/types'
import { HeaderBlock } from './HeaderBlock'

describe('HeaderBlock', () => {
  it('renders contact links as anchors for PDF export', () => {
    const contact: ContactInfo = {
      fullName: 'Maria Alvarez',
      jobTitle: 'Certified Nursing Assistant',
      phone: '(614) 555-0148',
      email: 'maria.alvarez@email.com',
      location: 'Columbus, OH',
      links: [
        {
          id: 'linkedin',
          kind: 'linkedin',
          label: 'linkedin.com/in/maria-alvarez-cna',
          url: 'linkedin.com/in/maria-alvarez-cna',
        },
      ],
    }

    render(<HeaderBlock contact={contact} headerStyle="centered" />)

    expect(screen.getByRole('link', { name: '(614) 555-0148' })).toHaveAttribute(
      'href',
      'tel:6145550148',
    )
    expect(screen.getByRole('link', { name: 'maria.alvarez@email.com' })).toHaveAttribute(
      'href',
      'mailto:maria.alvarez@email.com',
    )
    expect(screen.getByRole('link', { name: 'linkedin.com/in/maria-alvarez-cna' })).toHaveAttribute(
      'href',
      'https://linkedin.com/in/maria-alvarez-cna',
    )
  })

  it('prints unsupported link schemes as plain text', () => {
    const contact: ContactInfo = {
      fullName: 'Maria Alvarez',
      jobTitle: '',
      phone: '',
      email: '',
      location: '',
      links: [
        {
          id: 'bad-link',
          kind: 'other',
          label: 'my site',
          url: 'javascript:alert(1)',
        },
      ],
    }

    render(<HeaderBlock contact={contact} headerStyle="centered" />)

    expect(screen.queryByRole('link', { name: 'my site' })).not.toBeInTheDocument()
    expect(screen.getByText('my site')).toBeInTheDocument()
  })
})
