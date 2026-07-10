import { describe, expect, it } from 'vitest'
import { buildRenderModel, isSectionEmpty, reconcileSections } from './renderModel'
import { createTestResume, createTestTemplate } from '@/test/fixtures'
import { createEmptyProfile } from '@/data/sampleProfile'
import { newId } from '@/lib/utils/ids'

describe('isSectionEmpty', () => {
  it('detects empty vs populated standard sections', () => {
    const content = createEmptyProfile()
    expect(isSectionEmpty(content, 'experience')).toBe(true)
    content.experience.push({
      id: newId(),
      company: 'Acme',
      title: 'Dev',
      location: '',
      startDate: '2024-01',
      endDate: null,
      current: true,
      bullets: [],
      skillsUsed: [],
      notes: '',
    })
    expect(isSectionEmpty(content, 'experience')).toBe(false)
  })

  it('detects empty vs populated custom sections by id', () => {
    const content = createEmptyProfile()
    const id = newId()
    content.customSections.push({ id, title: 'Publications', items: [] })
    expect(isSectionEmpty(content, `custom:${id}`)).toBe(true)
    content.customSections[0]!.items.push({ id: newId(), heading: '', body: 'x', bullets: [] })
    expect(isSectionEmpty(content, `custom:${id}`)).toBe(false)
  })

  it('treats an unknown custom section id as empty', () => {
    const content = createEmptyProfile()
    expect(isSectionEmpty(content, `custom:${newId()}`)).toBe(true)
  })
})

describe('reconcileSections', () => {
  it('adds configs for every standard section when starting from empty', () => {
    const resume = createTestResume({ sections: [] })
    const sections = reconcileSections(resume)
    expect(sections.map((s) => s.kind).sort()).toEqual(
      [
        'awards',
        'certifications',
        'education',
        'experience',
        'projects',
        'references',
        'skills',
        'summary',
        'volunteer',
      ].sort(),
    )
  })

  it('makes populated sections visible by default and empty ones hidden', () => {
    const content = createEmptyProfile()
    content.summary = 'A summary.'
    const resume = createTestResume({ content, sections: [] })
    const sections = reconcileSections(resume)
    expect(sections.find((s) => s.kind === 'summary')?.visible).toBe(true)
    expect(sections.find((s) => s.kind === 'experience')?.visible).toBe(false)
  })

  it('preserves order and visibility of existing entries untouched', () => {
    const resume = createTestResume({
      sections: [{ kind: 'experience', visible: false, detailLevel: 'brief' }],
    })
    const sections = reconcileSections(resume)
    expect(sections[0]).toEqual({ kind: 'experience', visible: false, detailLevel: 'brief' })
  })

  it('adds a config for a new custom section and drops configs for deleted ones', () => {
    const content = createEmptyProfile()
    const keepId = newId()
    content.customSections.push({
      id: keepId,
      title: 'Kept',
      items: [{ id: newId(), heading: '', body: 'x', bullets: [] }],
    })
    const resume = createTestResume({
      content,
      sections: [{ kind: `custom:${newId()}`, visible: true, detailLevel: 'standard' }],
    })
    const sections = reconcileSections(resume)
    expect(sections.some((s) => s.kind === `custom:${keepId}`)).toBe(true)
    expect(sections.filter((s) => s.kind.startsWith('custom:'))).toHaveLength(1)
  })
})

describe('buildRenderModel', () => {
  it('only includes visible, non-empty sections, in order', () => {
    const content = createEmptyProfile()
    content.summary = 'A summary.'
    content.skills.push({ id: newId(), label: 'Tools', skills: ['Git'] })
    const resume = createTestResume({
      content,
      sections: [
        { kind: 'summary', visible: true, detailLevel: 'standard' },
        { kind: 'experience', visible: true, detailLevel: 'standard' }, // empty -> excluded
        { kind: 'skills', visible: false, detailLevel: 'standard' }, // hidden -> excluded
      ],
    })
    const model = buildRenderModel(resume, createTestTemplate())
    expect(model.orderedSections.map((s) => s.kind)).toEqual(['summary'])
  })

  it('resolves theme tokens from accent, creative level, and density', () => {
    const resume = createTestResume({
      design: {
        templateId: 'test-template',
        accentId: 'navy',
        fontPairingId: null,
        creativeLevel: 'bold',
        density: 'compact',
        dateFormat: 'MMM YYYY',
        pageLimit: null,
      },
    })
    const template = createTestTemplate({
      creativeSupport: {
        conservative: { accentUsage: 'none', divider: 'none', headerScale: 1, showAccentGlyphs: false },
        balanced: { accentUsage: 'lines', divider: 'hairline', headerScale: 1.15, showAccentGlyphs: false },
        bold: { accentUsage: 'blocks', divider: 'accent-bar', headerScale: 1.35, showAccentGlyphs: true },
      },
      spacing: { pagePaddingIn: 0.6, sectionGap: 20, itemGap: 10, lineHeight: 1.4 },
    })
    const model = buildRenderModel(resume, template)
    expect(model.theme.accent).toBe('#1e3a5f')
    expect(model.theme.nameScale).toBe(1.35)
    expect(model.theme.accentUsage).toBe('blocks')
    expect(model.theme.sectionGap).toBeCloseTo(17)
  })

  it('falls back to the template font pairing when fontPairingId is unknown', () => {
    const resume = createTestResume({
      design: {
        templateId: 'test-template',
        accentId: 'ink',
        fontPairingId: 'does-not-exist',
        creativeLevel: 'balanced',
        density: 'normal',
        dateFormat: 'MMM YYYY',
        pageLimit: null,
      },
    })
    const template = createTestTemplate()
    const model = buildRenderModel(resume, template)
    expect(model.theme.fontHeading).toBe(template.fontPairing.heading)
  })
})
