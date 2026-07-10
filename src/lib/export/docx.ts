import type * as Docx from 'docx'
import type {
  AwardItem,
  Bullet,
  CertificationItem,
  CustomSectionItem,
  DesignConfig,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  Resume,
  SectionKind,
  SkillGroup,
  VolunteerItem,
} from '@/types'
import { sectionTitle } from '@/templates/sections/sectionTitles'
import { getTemplate } from '@/templates/registry'
import { buildRenderModel, type RenderModel } from '@/templates/renderModel'
import { formatDateRange, formatYearMonth } from '@/lib/utils/dates'

type DocxModule = typeof Docx

const SPACING_AFTER = 120
const SECTION_SPACING_BEFORE = 280

export async function buildDocxBlob(resume: Resume): Promise<Blob> {
  const docx = await import('docx')
  const template = getTemplate(resume.design.templateId)
  const model = buildRenderModel(resume, template)
  const document = new docx.Document({
    creator: 'Resume Studio',
    title: resume.name,
    description: 'ATS-safe simplified DOCX export from Resume Studio.',
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720,
              right: 720,
              bottom: 720,
              left: 720,
            },
          },
        },
        children: buildDocumentChildren(model, docx),
      },
    ],
  })

  return docx.Packer.toBlob(document)
}

export async function downloadDocx(resume: Resume) {
  const blob = await buildDocxBlob(resume)
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `${sanitizeFilename(resume.name || 'resume')}.docx`
  document.body.append(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}

function buildDocumentChildren(model: RenderModel, docx: DocxModule): Docx.FileChild[] {
  const children: Docx.FileChild[] = [
    new docx.Paragraph({
      alignment: docx.AlignmentType.CENTER,
      heading: docx.HeadingLevel.TITLE,
      spacing: { after: 80 },
      children: [
        new docx.TextRun({ text: model.content.contact.fullName || 'Your Name', bold: true }),
      ],
    }),
  ]

  const contactLine = [
    model.content.contact.jobTitle,
    model.content.contact.location,
    model.content.contact.phone,
    model.content.contact.email,
    ...model.content.contact.links.map((link) => link.label || link.url),
  ]
    .filter(Boolean)
    .join(' | ')

  if (contactLine) {
    children.push(
      new docx.Paragraph({
        alignment: docx.AlignmentType.CENTER,
        spacing: { after: 240 },
        children: [new docx.TextRun({ text: contactLine, size: 20 })],
      }),
    )
  }

  for (const section of model.orderedSections) {
    children.push(...renderSection(model, section.kind, docx))
  }

  return children
}

function renderSection(model: RenderModel, kind: SectionKind, docx: DocxModule): Docx.FileChild[] {
  const title = sectionTitle(kind, model.content)
  const children: Docx.FileChild[] = [sectionHeading(title, docx)]
  const { content, dateFormat } = model

  switch (kind) {
    case 'summary':
      children.push(bodyParagraph(content.summary, docx))
      break
    case 'experience':
      children.push(...content.experience.flatMap((item) => experienceItem(item, dateFormat, docx)))
      break
    case 'education':
      children.push(...content.education.flatMap((item) => educationItem(item, dateFormat, docx)))
      break
    case 'certifications':
      children.push(...content.certifications.map((item) => certificationItem(item, dateFormat, docx)))
      break
    case 'skills':
      children.push(...skillsItems(content.skills, docx))
      break
    case 'projects':
      children.push(...content.projects.flatMap((item) => projectItem(item, dateFormat, docx)))
      break
    case 'awards':
      children.push(...content.awards.map((item) => awardItem(item, dateFormat, docx)))
      break
    case 'volunteer':
      children.push(...content.volunteer.flatMap((item) => volunteerItem(item, dateFormat, docx)))
      break
    case 'references':
      children.push(bodyParagraph(content.referencesStatement, docx))
      break
    default:
      if (kind.startsWith('custom:')) {
        const custom = content.customSections.find((section) => `custom:${section.id}` === kind)
        if (custom) children.push(...custom.items.flatMap((item) => customSectionItem(item, docx)))
      }
  }

  return children
}

function sectionHeading(title: string, docx: DocxModule): Docx.Paragraph {
  return new docx.Paragraph({
    heading: docx.HeadingLevel.HEADING_2,
    spacing: { before: SECTION_SPACING_BEFORE, after: 80 },
    children: [new docx.TextRun({ text: title.toUpperCase(), bold: true })],
  })
}

function bodyParagraph(text: string, docx: DocxModule): Docx.Paragraph {
  return new docx.Paragraph({
    spacing: { after: SPACING_AFTER },
    children: [new docx.TextRun(text)],
  })
}

function itemHeading(primary: string, secondary: string, docx: DocxModule, date = ''): Docx.Paragraph {
  const label = [primary, secondary].filter(Boolean).join(' | ')
  const text = date ? `${label} (${date})` : label
  return new docx.Paragraph({
    spacing: { before: 120, after: 40 },
    children: [new docx.TextRun({ text, bold: true })],
  })
}

function bulletParagraph(text: string, docx: DocxModule): Docx.Paragraph {
  return new docx.Paragraph({
    bullet: { level: 0 },
    spacing: { after: 40 },
    children: [new docx.TextRun(text)],
  })
}

function bulletList(bullets: Bullet[], docx: DocxModule): Docx.Paragraph[] {
  return bullets.map((bullet) => bulletParagraph(bullet.text, docx))
}

function experienceItem(
  item: ExperienceItem,
  dateFormat: DesignConfig['dateFormat'],
  docx: DocxModule,
): Docx.FileChild[] {
  return [
    itemHeading(
      item.title,
      [item.company, item.location].filter(Boolean).join(', '),
      docx,
      formatDateRange(item.startDate, item.endDate, item.current, dateFormat),
    ),
    ...bulletList(item.bullets, docx),
  ]
}

function educationItem(
  item: EducationItem,
  dateFormat: DesignConfig['dateFormat'],
  docx: DocxModule,
): Docx.FileChild[] {
  const location = [item.school, item.location, item.gpa ? `GPA: ${item.gpa}` : '']
    .filter(Boolean)
    .join(', ')
  return [
    itemHeading(
      item.degree,
      location,
      docx,
      formatDateRange(item.startDate, item.endDate, false, dateFormat),
    ),
    ...bulletList(item.highlights, docx),
  ]
}

function certificationItem(
  item: CertificationItem,
  dateFormat: DesignConfig['dateFormat'],
  docx: DocxModule,
): Docx.FileChild {
  const date = item.issueDate ? formatYearMonth(item.issueDate, dateFormat) : ''
  return itemHeading(item.name, item.issuer, docx, date)
}

function skillsItems(groups: SkillGroup[], docx: DocxModule): Docx.FileChild[] {
  return groups.map((group) =>
    bodyParagraph(`${group.label ? `${group.label}: ` : ''}${group.skills.join(', ')}`, docx),
  )
}

function projectItem(
  item: ProjectItem,
  dateFormat: DesignConfig['dateFormat'],
  docx: DocxModule,
): Docx.FileChild[] {
  const date =
    item.startDate || item.endDate
      ? formatDateRange(item.startDate, item.endDate, false, dateFormat)
      : ''
  const extras = [item.role, item.url].filter(Boolean).join(' | ')
  return [
    itemHeading(item.name, extras, docx, date),
    ...bulletList(item.bullets, docx),
    ...(item.technologies.length > 0 ? [bodyParagraph(item.technologies.join(', '), docx)] : []),
  ]
}

function awardItem(
  item: AwardItem,
  dateFormat: DesignConfig['dateFormat'],
  docx: DocxModule,
): Docx.FileChild {
  const date = item.date ? formatYearMonth(item.date, dateFormat) : ''
  if (!item.description) return itemHeading(item.title, item.issuer, docx, date)
  return new docx.Paragraph({
    spacing: { before: 120, after: SPACING_AFTER },
    children: [
      new docx.TextRun({ text: `${item.title}${item.issuer ? ` | ${item.issuer}` : ''}`, bold: true }),
      new docx.TextRun(item.date ? ` (${date})` : ''),
      new docx.TextRun(` - ${item.description}`),
    ],
  })
}

function volunteerItem(
  item: VolunteerItem,
  dateFormat: DesignConfig['dateFormat'],
  docx: DocxModule,
): Docx.FileChild[] {
  return [
    itemHeading(
      item.role,
      item.organization,
      docx,
      formatDateRange(item.startDate, item.endDate, false, dateFormat),
    ),
    ...bulletList(item.bullets, docx),
  ]
}

function customSectionItem(item: CustomSectionItem, docx: DocxModule): Docx.FileChild[] {
  return [
    ...(item.heading ? [itemHeading(item.heading, '', docx)] : []),
    ...(item.body ? [bodyParagraph(item.body, docx)] : []),
    ...bulletList(item.bullets, docx),
  ]
}

function sanitizeFilename(value: string): string {
  return value.replace(/[<>:"/\\|?*]+/g, '-').trim()
}
