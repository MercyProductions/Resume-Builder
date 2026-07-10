import { describe, expect, it } from 'vitest'
import JSZip from 'jszip'
import { createSampleProfile } from '@/data/sampleProfile'
import { createTestResume } from '@/test/fixtures'
import { buildDocxBlob } from './docx'

describe('buildDocxBlob', () => {
  it('generates a valid docx package with resume content', async () => {
    const resume = createTestResume({
      name: 'Nursing Resume',
      content: createSampleProfile(),
      sections: [
        { kind: 'summary', visible: true, detailLevel: 'standard' },
        { kind: 'experience', visible: true, detailLevel: 'standard' },
        { kind: 'skills', visible: true, detailLevel: 'standard' },
      ],
    })

    const blob = await buildDocxBlob(resume)
    const zip = await JSZip.loadAsync(await blob.arrayBuffer())
    const documentXml = await zip.file('word/document.xml')?.async('string')

    expect(zip.file('[Content_Types].xml')).toBeTruthy()
    expect(documentXml).toContain('Maria Alvarez')
    expect(documentXml).toContain('SUMMARY')
    expect(documentXml).toContain('EXPERIENCE')
  })
})
