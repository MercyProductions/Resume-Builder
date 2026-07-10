import { describe, expect, it } from 'vitest'
import { analyzeJobDescription, tokenize } from './keywords'
import { createSampleProfile } from '@/data/sampleProfile'
import { createTestResume } from '@/test/fixtures'

describe('keyword pipeline', () => {
  it('preserves c++, c#, and node.js tokens', () => {
    expect(tokenize('C++ C# Node.js CI/CD')).toEqual(['c++', 'c#', 'node.js', 'ci/cd'])
  })

  it('matches synonyms between a nursing job description and the resume', () => {
    const resume = createTestResume({ jobType: 'nursing', content: createSampleProfile() })
    const report = analyzeJobDescription(
      'Registered nurse role requiring EHR documentation, vital signs, BLS, fall risk work, medication administration, and patient care.',
      resume,
    )

    expect(report.matched.map((hit) => hit.keyword)).toContain('emr')
    expect(report.matched.map((hit) => hit.keyword)).toContain('vital signs')
    expect(report.matched.map((hit) => hit.keyword)).toContain('bls')
    expect(report.missing.map((hit) => hit.keyword)).toContain('medication administration')
  })

  it('keeps high-frequency non-taxonomy phrases as other keywords', () => {
    const resume = createTestResume({ content: createSampleProfile() })
    const report = analyzeJobDescription(
      'The role supports magnet journey work. Magnet journey planning and magnet journey reporting are required.',
      resume,
    )

    expect(report.missing.some((hit) => hit.keyword === 'magnet journey')).toBe(true)
  })
})
