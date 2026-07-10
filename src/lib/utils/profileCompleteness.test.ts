import { describe, expect, it } from 'vitest'
import { computeProfileCompleteness, isProfileSectionComplete } from './profileCompleteness'
import { createEmptyProfile, createSampleProfile } from '@/data/sampleProfile'

describe('isProfileSectionComplete', () => {
  it('treats an empty profile as incomplete everywhere', () => {
    const profile = createEmptyProfile()
    expect(isProfileSectionComplete(profile, 'contact')).toBe(false)
    expect(isProfileSectionComplete(profile, 'experience')).toBe(false)
  })

  it('treats contact as complete only once name, email, and phone are all set', () => {
    const profile = createEmptyProfile()
    profile.contact.fullName = 'Jane Doe'
    expect(isProfileSectionComplete(profile, 'contact')).toBe(false)
    profile.contact.email = 'jane@example.com'
    profile.contact.phone = '555-0100'
    expect(isProfileSectionComplete(profile, 'contact')).toBe(true)
  })
})

describe('computeProfileCompleteness', () => {
  it('is 0 for an empty profile', () => {
    expect(computeProfileCompleteness(createEmptyProfile())).toBe(0)
  })

  it('is 90 for the sample profile (every section but custom sections is populated)', () => {
    expect(computeProfileCompleteness(createSampleProfile())).toBe(90)
  })
})
