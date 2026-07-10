import { describe, expect, it } from 'vitest'
import { runChecker, scoreFindings } from './qualityRules'
import { createEmptyProfile } from '@/data/sampleProfile'
import { createTestResume } from '@/test/fixtures'
import { newId } from '@/lib/utils/ids'

describe('runChecker', () => {
  it('catches seeded contact, bullet, balance, ATS, and spelling flaws', () => {
    const content = createEmptyProfile()
    const jobId = newId()
    const bulletId = newId()
    content.contact = {
      fullName: 'Alex Example',
      jobTitle: 'Nursing Student',
      phone: '',
      email: 'party420@example.com',
      location: '123 Main Street',
      links: [],
    }
    content.summary = 'Reliable team player with strong results-driven attitude.'
    content.experience = [
      {
        id: jobId,
        company: 'Clinic',
        title: 'Care Assistant',
        location: '',
        startDate: '2024-01',
        endDate: null,
        current: true,
        bullets: [{ id: bulletId, text: 'Responsible for patient care and teh teh charting' }],
        skillsUsed: [],
        notes: '',
      },
    ]
    content.skills = [{ id: newId(), label: 'Clinical', skills: ['Vitals'] }]
    content.certifications = [
      {
        id: newId(),
        name: 'Expired Cert',
        issuer: 'Board',
        issueDate: '2019-01',
        expiryDate: '2020-01',
        credentialId: '',
      },
    ]

    const resume = createTestResume({
      jobType: 'nursing',
      content,
      design: {
        templateId: 'circuit',
        accentId: 'teal',
        fontPairingId: null,
        creativeLevel: 'balanced',
        density: 'normal',
        dateFormat: 'YYYY',
        pageLimit: 1,
      },
      sections: [
        { kind: 'experience', visible: true, detailLevel: 'standard' },
        { kind: 'summary', visible: true, detailLevel: 'standard' },
        { kind: 'skills', visible: true, detailLevel: 'standard' },
        { kind: 'certifications', visible: true, detailLevel: 'standard' },
      ],
    })

    const ids = runChecker(resume, { pageCount: 2 }).map((finding) => finding.ruleId)
    expect(ids).toContain('QC-01')
    expect(ids).toContain('QC-02')
    expect(ids).toContain('QC-03')
    expect(ids).toContain('QC-05')
    expect(ids).toContain('QC-21')
    expect(ids).toContain('QC-22')
    expect(ids).toContain('QC-31')
    expect(ids).toContain('QC-32')
    expect(ids).toContain('QC-40')
    expect(ids.some((id) => id.startsWith('QC-10'))).toBe(true)
    expect(ids.some((id) => id.startsWith('QC-11'))).toBe(true)
    expect(ids.some((id) => id.startsWith('QC-24'))).toBe(true)
  })

  it('provides mechanical auto-fixes for section order and reverse chronology', () => {
    const content = createEmptyProfile()
    content.experience = [
      {
        id: newId(),
        company: 'Older',
        title: 'Assistant',
        location: '',
        startDate: '2020-01',
        endDate: '2021-01',
        current: false,
        bullets: [],
        skillsUsed: [],
        notes: '',
      },
      {
        id: newId(),
        company: 'Newer',
        title: 'Lead',
        location: '',
        startDate: '2024-01',
        endDate: null,
        current: true,
        bullets: [],
        skillsUsed: [],
        notes: '',
      },
    ]
    const resume = createTestResume({
      jobType: 'student',
      content,
      sections: [
        { kind: 'experience', visible: true, detailLevel: 'standard' },
        { kind: 'education', visible: true, detailLevel: 'standard' },
        { kind: 'summary', visible: true, detailLevel: 'standard' },
      ],
    })

    const findings = runChecker(resume)
    const orderFix = findings.find((finding) => finding.ruleId === 'QC-05')?.autoFix?.(resume)
    const chronologyFix = findings.find((finding) => finding.ruleId === 'QC-06')?.autoFix?.(resume)

    expect(orderFix?.sections?.[0]?.kind).toBe('summary')
    expect(chronologyFix?.content?.experience[0]?.company).toBe('Newer')
  })

  it('scores findings and respects dismissed rule ids', () => {
    const resume = createTestResume({ dismissedFindings: ['QC-01'] })
    const visibleFindings = runChecker(resume)
    expect(visibleFindings.map((finding) => finding.ruleId)).not.toContain('QC-01')
    expect(scoreFindings(visibleFindings)).toBeLessThanOrEqual(100)
  })
})
