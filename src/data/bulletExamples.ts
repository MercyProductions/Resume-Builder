import type { JobType } from '@/types'

export const BULLET_EXAMPLES: Record<JobType, string[]> = {
  healthcare: [
    'Monitored vital signs for 18 residents per shift and escalated condition changes to nursing staff.',
    'Documented intake, output, and mobility notes in the EMR with complete end-of-shift charting.',
    'Supported fall-prevention routines that improved resident safety during high-census shifts.',
  ],
  nursing: [
    'Assisted 12 patients per shift with ADLs, mobility, and hygiene while maintaining dignity and safety.',
    'Charted vital signs every 4 hours and maintained 100% documentation accuracy in quarterly audits.',
    'Educated patients and families on care-plan steps before discharge from med-surg units.',
  ],
  tech: [
    'Resolved 35+ support tickets weekly by documenting root causes and standardizing repeat fixes.',
    'Automated device inventory updates, reducing manual tracking time by 4 hours per week.',
    'Maintained Linux workstations and escalated network issues with clear reproduction notes.',
  ],
  cybersecurity: [
    'Investigated SIEM alerts and documented incident timelines for analyst review.',
    'Hardened endpoint configurations against common vulnerabilities across 120 devices.',
    'Coordinated patch verification and reduced overdue critical updates by 30%.',
  ],
  software: [
    'Built React components used across 6 product workflows, improving consistency and delivery speed.',
    'Reduced API latency by 28% by profiling database queries and adding targeted indexes.',
    'Implemented CI checks that caught TypeScript and test failures before merge.',
  ],
  business: [
    'Analyzed weekly sales reports and identified two process gaps affecting forecast accuracy.',
    'Coordinated vendor follow-ups that reduced delayed shipments by 18%.',
    'Prepared executive summaries for monthly operating reviews with clear action owners.',
  ],
  'customer-service': [
    'Resolved 60+ customer inquiries daily while maintaining calm, accurate communication.',
    'Documented recurring account issues and helped reduce repeat contacts by 12%.',
    'Trained 4 new team members on POS workflows and escalation guidelines.',
  ],
  management: [
    'Led a 9-person team through schedule changes while maintaining service coverage.',
    'Coached supervisors on weekly performance reviews and raised goal completion by 20%.',
    'Managed operating plans and reported staffing risks before peak periods.',
  ],
  trades: [
    'Completed preventive maintenance on 40+ units monthly while following OSHA safety practices.',
    'Read blueprints and installed fixtures within tolerance on commercial job sites.',
    'Troubleshot equipment failures and reduced repeat service calls through documented fixes.',
  ],
  creative: [
    'Designed campaign assets across web and print, delivering final files ahead of launch.',
    'Built a portfolio case study that clarified research, concept direction, and final outcomes.',
    'Coordinated edits with stakeholders and reduced revision rounds through clearer proofs.',
  ],
  'entry-level': [
    'Balanced coursework and part-time work while meeting weekly team goals.',
    'Supported front-desk operations by greeting visitors, updating records, and routing calls.',
    'Completed training modules ahead of schedule and applied feedback in daily tasks.',
  ],
  student: [
    'Led a class project team of 4 and presented findings to faculty and peers.',
    'Completed clinical coursework in patient safety, documentation, and infection control.',
    'Organized volunteer shifts and tracked attendance for a campus service event.',
  ],
}
