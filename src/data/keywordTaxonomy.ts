import type { JobType } from '@/types'

export interface KeywordTaxonomyEntry {
  term: string
  synonyms: string[]
  category:
    | 'clinical'
    | 'technical'
    | 'tooling'
    | 'certifications'
    | 'soft'
    | 'operations'
    | 'safety'
    | 'customer'
    | 'leadership'
    | 'other'
  jobTypes: JobType[]
}

const healthcare: KeywordTaxonomyEntry[] = [
  term('patient care', ['direct care', 'bedside care', 'resident care'], 'clinical', ['healthcare', 'nursing']),
  term('vital signs', ['vitals', 'blood pressure', 'temperature', 'pulse'], 'clinical', ['healthcare', 'nursing']),
  term('emr', ['ehr', 'electronic medical record', 'electronic health record'], 'tooling', ['healthcare', 'nursing']),
  term('epic', ['epic systems'], 'tooling', ['healthcare', 'nursing']),
  term('documentation', ['charting', 'clinical documentation'], 'clinical', ['healthcare', 'nursing']),
  term('care plans', ['plan of care', 'individualized care plan'], 'clinical', ['healthcare', 'nursing']),
  term('med-surg', ['medical surgical', 'medical-surgical'], 'clinical', ['nursing']),
  term('telemetry', ['telemetry unit', 'cardiac monitoring'], 'clinical', ['nursing']),
  term('triage', ['triaged', 'patient triage'], 'clinical', ['healthcare', 'nursing']),
  term('wound care', ['dressing changes', 'skin integrity'], 'clinical', ['healthcare', 'nursing']),
  term('infection control', ['standard precautions', 'ppe'], 'safety', ['healthcare', 'nursing']),
  term('fall prevention', ['fall risk', 'fall-risk'], 'safety', ['healthcare', 'nursing']),
  term('patient transfers', ['transfers', 'ambulation', 'mobility assistance'], 'clinical', ['healthcare', 'nursing']),
  term('adl assistance', ['activities of daily living', 'personal care'], 'clinical', ['healthcare', 'nursing']),
  term('medication administration', ['administered medication', 'med pass'], 'clinical', ['nursing']),
  term('cpr', ['cardiopulmonary resuscitation'], 'certifications', ['healthcare', 'nursing']),
  term('bls', ['basic life support'], 'certifications', ['healthcare', 'nursing']),
  term('cna', ['certified nursing assistant'], 'certifications', ['healthcare', 'nursing']),
  term('rn', ['registered nurse'], 'certifications', ['nursing']),
  term('patient education', ['educated patients', 'family education'], 'clinical', ['healthcare', 'nursing']),
  term('shift handoff', ['handoff', 'shift report'], 'operations', ['healthcare', 'nursing']),
  term('hipaa', ['patient privacy'], 'safety', ['healthcare', 'nursing']),
  term('acute care', ['hospital care'], 'clinical', ['healthcare', 'nursing']),
  term('long-term care', ['ltc', 'skilled nursing facility'], 'clinical', ['healthcare', 'nursing']),
]

const technical: KeywordTaxonomyEntry[] = [
  term('javascript', ['js', 'ecmascript'], 'technical', ['software', 'tech']),
  term('typescript', ['ts'], 'technical', ['software', 'tech']),
  term('react', ['react.js', 'reactjs'], 'technical', ['software', 'tech']),
  term('node.js', ['node', 'nodejs'], 'technical', ['software', 'tech']),
  term('python', ['python3'], 'technical', ['software', 'tech', 'cybersecurity']),
  term('c++', ['cpp'], 'technical', ['software', 'tech']),
  term('c#', ['csharp', '.net'], 'technical', ['software', 'tech']),
  term('sql', ['structured query language'], 'technical', ['software', 'tech', 'business']),
  term('postgresql', ['postgres'], 'tooling', ['software', 'tech']),
  term('mysql', ['mariadb'], 'tooling', ['software', 'tech']),
  term('git', ['github', 'version control'], 'tooling', ['software', 'tech', 'cybersecurity']),
  term('ci/cd', ['continuous integration', 'continuous delivery', 'continuous deployment'], 'operations', ['software', 'tech']),
  term('docker', ['containers', 'containerization'], 'tooling', ['software', 'tech']),
  term('kubernetes', ['k8s'], 'tooling', ['software', 'tech']),
  term('aws', ['amazon web services'], 'tooling', ['software', 'tech', 'cybersecurity']),
  term('azure', ['microsoft azure'], 'tooling', ['software', 'tech', 'cybersecurity']),
  term('linux', ['unix'], 'tooling', ['software', 'tech', 'cybersecurity']),
  term('api', ['rest api', 'graphql'], 'technical', ['software', 'tech']),
  term('testing', ['unit tests', 'integration tests', 'qa'], 'technical', ['software', 'tech']),
  term('agile', ['scrum', 'kanban'], 'operations', ['software', 'tech', 'business']),
  term('security', ['cybersecurity', 'information security'], 'technical', ['cybersecurity', 'tech']),
  term('incident response', ['ir', 'security incidents'], 'technical', ['cybersecurity']),
  term('siem', ['splunk', 'sentinel'], 'tooling', ['cybersecurity']),
  term('vulnerability management', ['vulnerability scanning', 'patch management'], 'technical', ['cybersecurity']),
  term('network security', ['firewalls', 'ids', 'ips'], 'technical', ['cybersecurity']),
]

const general: KeywordTaxonomyEntry[] = [
  term('customer service', ['client service', 'guest service'], 'customer', ['customer-service', 'business', 'entry-level']),
  term('crm', ['salesforce', 'hubspot'], 'tooling', ['business', 'customer-service']),
  term('data entry', ['records management'], 'operations', ['business', 'customer-service', 'entry-level']),
  term('scheduling', ['calendar management', 'appointments'], 'operations', ['business', 'healthcare', 'customer-service']),
  term('inventory', ['stock control', 'materials management'], 'operations', ['trades', 'business']),
  term('sales', ['business development'], 'customer', ['business', 'customer-service']),
  term('cash handling', ['pos', 'point of sale'], 'operations', ['customer-service', 'entry-level']),
  term('team leadership', ['led team', 'supervised', 'coached'], 'leadership', ['management', 'business']),
  term('training', ['mentored', 'onboarding'], 'leadership', ['management', 'healthcare', 'business']),
  term('project management', ['managed projects', 'project planning'], 'leadership', ['management', 'business', 'tech']),
  term('budgeting', ['budget management', 'forecasting'], 'operations', ['management', 'business']),
  term('communication', ['written communication', 'verbal communication'], 'soft', ['business', 'customer-service', 'healthcare']),
  term('bilingual', ['spanish', 'multilingual'], 'soft', ['customer-service', 'healthcare', 'business']),
  term('problem solving', ['troubleshooting', 'root cause'], 'soft', ['software', 'tech', 'business', 'trades']),
  term('osha', ['workplace safety'], 'safety', ['trades', 'business']),
  term('maintenance', ['preventive maintenance', 'repair'], 'technical', ['trades']),
  term('blueprints', ['schematics', 'technical drawings'], 'technical', ['trades']),
  term('portfolio', ['case studies', 'creative work'], 'other', ['creative']),
  term('adobe creative suite', ['photoshop', 'illustrator', 'indesign'], 'tooling', ['creative']),
  term('figma', ['product design', 'ui design'], 'tooling', ['creative', 'software', 'tech']),
  term('research', ['market research', 'user research'], 'operations', ['business', 'creative', 'student']),
  term('coursework', ['academic projects'], 'other', ['student', 'entry-level']),
  term('internship', ['intern'], 'other', ['student', 'entry-level']),
]

export const KEYWORD_TAXONOMY: KeywordTaxonomyEntry[] = [
  ...healthcare,
  ...technical,
  ...general,
]

function term(
  termValue: string,
  synonyms: string[],
  category: KeywordTaxonomyEntry['category'],
  jobTypes: JobType[],
): KeywordTaxonomyEntry {
  return { term: termValue, synonyms, category, jobTypes }
}
