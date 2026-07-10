import type { Profile } from '@/types'
import { newId } from '@/lib/utils/ids'

/** A blank profile — the store's initial state before the user enters anything or loads the sample. */
export function createEmptyProfile(): Profile {
  return {
    contact: {
      fullName: '',
      jobTitle: '',
      phone: '',
      email: '',
      location: '',
      links: [],
    },
    targetRole: '',
    summary: '',
    experience: [],
    education: [],
    certifications: [],
    skills: [],
    projects: [],
    awards: [],
    volunteer: [],
    referencesStatement: '',
    customSections: [],
    updatedAt: Date.now(),
  }
}

/**
 * A rich, realistic sample profile used to demo every screen without the
 * user having to type anything first (Dashboard "Load sample profile").
 * CNA working toward an RN degree — deliberately the same domain as the
 * bullet-builder example in docs/INTELLIGENCE.md so the two stay coherent.
 */
export function createSampleProfile(): Profile {
  return {
    contact: {
      fullName: 'Maria Alvarez',
      jobTitle: 'Certified Nursing Assistant',
      phone: '(614) 555-0148',
      email: 'maria.alvarez@email.com',
      location: 'Columbus, OH',
      links: [
        {
          id: newId(),
          kind: 'linkedin',
          label: 'linkedin.com/in/maria-alvarez-cna',
          url: 'https://linkedin.com/in/maria-alvarez-cna',
        },
      ],
    },
    targetRole: 'Registered Nurse',
    summary:
      'Certified Nursing Assistant with 3+ years of direct patient care experience in long-term care and acute settings, currently completing a BSN. Known for calm, attentive bedside manner and precise documentation under high patient loads.',
    experience: [
      {
        id: newId(),
        company: 'Riverside Long-Term Care',
        title: 'Certified Nursing Assistant',
        location: 'Columbus, OH',
        startDate: '2022-06',
        endDate: null,
        current: true,
        bullets: [
          {
            id: newId(),
            text: 'Provide direct care for a 12-patient caseload each shift, assisting with activities of daily living, mobility, and personal hygiene.',
          },
          {
            id: newId(),
            text: 'Record vital signs and intake/output logs for all assigned residents every 4 hours, maintaining 100% documentation accuracy across quarterly chart audits.',
          },
          {
            id: newId(),
            text: 'Partner with RNs and physical therapists to execute individualized care plans, flagging condition changes that led to 15+ early physician interventions.',
          },
          {
            id: newId(),
            text: 'Train and mentor 6 newly hired CNAs on facility charting software and fall-prevention protocol.',
          },
        ],
        skillsUsed: ['Patient Care', 'Vital Signs', 'EMR Documentation', 'Mentoring'],
        notes: '',
      },
      {
        id: newId(),
        company: 'Mercy General Hospital',
        title: 'CNA — Float Pool (PRN)',
        location: 'Columbus, OH',
        startDate: '2020-08',
        endDate: '2022-05',
        current: false,
        bullets: [
          {
            id: newId(),
            text: 'Rotated across med-surg, telemetry, and rehab units, adapting quickly to unit-specific protocols and patient acuity levels.',
          },
          {
            id: newId(),
            text: 'Assisted with ambulation and transfers for post-surgical patients, contributing to a unit-wide reduction in fall incidents.',
          },
          {
            id: newId(),
            text: 'Communicated shift-change updates to incoming staff for 8-10 patients nightly, reducing handoff omissions flagged in unit audits.',
          },
          {
            id: newId(),
            text: 'Responded to call lights within an average of 3 minutes during high-census shifts.',
          },
        ],
        skillsUsed: ['Acute Care', 'Patient Transfers', 'Shift Handoff', 'Telemetry Units'],
        notes: '',
      },
    ],
    education: [
      {
        id: newId(),
        school: 'Columbus State Community College',
        degree: 'BSN, Nursing (in progress)',
        location: 'Columbus, OH',
        startDate: '2023-01',
        endDate: null,
        gpa: '3.7',
        highlights: [
          { id: newId(), text: "Dean's List, Fall 2023 and Spring 2024" },
          { id: newId(), text: 'Member, Student Nurses Association' },
        ],
      },
      {
        id: newId(),
        school: 'Columbus State Community College',
        degree: 'CNA Certificate Program',
        location: 'Columbus, OH',
        startDate: '2020-01',
        endDate: '2020-05',
        gpa: '',
        highlights: [],
      },
    ],
    certifications: [
      {
        id: newId(),
        name: 'Certified Nursing Assistant (CNA)',
        issuer: 'Ohio Board of Nursing',
        issueDate: '2020-05',
        expiryDate: '2026-05',
        credentialId: 'OH-CNA-88214',
      },
      {
        id: newId(),
        name: 'Basic Life Support (BLS)',
        issuer: 'American Heart Association',
        issueDate: '2024-03',
        expiryDate: '2026-03',
        credentialId: '',
      },
    ],
    skills: [
      {
        id: newId(),
        label: 'Clinical Skills',
        skills: ['Vital Signs', 'Patient Transfers', 'Wound Care Basics', 'ADL Assistance', 'EMR Charting'],
      },
      {
        id: newId(),
        label: 'Tools & Systems',
        skills: ['Epic', 'PointClickCare'],
      },
      {
        id: newId(),
        label: 'Other',
        skills: ['Bilingual (English/Spanish)', 'CPR Instruction'],
      },
    ],
    projects: [
      {
        id: newId(),
        name: 'Fall-Risk Screening Initiative',
        role: 'Student Lead',
        url: '',
        startDate: '2024-01',
        endDate: '2024-04',
        bullets: [
          {
            id: newId(),
            text: 'Designed a bedside fall-risk checklist adopted by 2 units after a clinical rotation project, presented findings to nursing faculty.',
          },
        ],
        technologies: [],
      },
    ],
    awards: [
      {
        id: newId(),
        title: 'CNA of the Quarter',
        issuer: 'Riverside Long-Term Care',
        date: '2023-09',
        description: 'Recognized for patient-family communication and documentation accuracy.',
      },
    ],
    volunteer: [
      {
        id: newId(),
        organization: 'Columbus Free Clinic',
        role: 'Volunteer Vitals Technician',
        startDate: '2021-03',
        endDate: null,
        bullets: [
          {
            id: newId(),
            text: 'Take vitals and intake history for uninsured patients at monthly community health clinics.',
          },
        ],
      },
    ],
    referencesStatement: 'Available upon request.',
    customSections: [],
    updatedAt: Date.now(),
  }
}
