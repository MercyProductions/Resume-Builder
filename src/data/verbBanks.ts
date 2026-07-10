export type BulletTone =
  | 'simple'
  | 'professional'
  | 'healthcare'
  | 'technical'
  | 'leadership'
  | 'achievement'

export type VerbKind = 'built' | 'improved' | 'led' | 'supported' | 'analyzed'

export const VERB_BANKS: Record<BulletTone, Record<VerbKind, string[]>> = {
  simple: {
    built: ['created', 'made', 'set up', 'organized', 'prepared', 'assembled', 'documented'],
    improved: ['improved', 'fixed', 'reduced', 'updated', 'simplified', 'strengthened'],
    led: ['led', 'guided', 'trained', 'planned', 'coordinated', 'managed'],
    supported: ['helped', 'supported', 'served', 'assisted', 'answered', 'maintained'],
    analyzed: ['reviewed', 'checked', 'tracked', 'measured', 'reported', 'found'],
  },
  professional: {
    built: ['developed', 'created', 'implemented', 'launched', 'standardized', 'documented'],
    improved: ['improved', 'streamlined', 'reduced', 'increased', 'optimized', 'strengthened'],
    led: ['led', 'coordinated', 'managed', 'trained', 'mentored', 'facilitated'],
    supported: ['supported', 'served', 'partnered', 'maintained', 'resolved', 'delivered'],
    analyzed: ['analyzed', 'evaluated', 'tracked', 'measured', 'reported', 'identified'],
  },
  healthcare: {
    built: ['documented', 'prepared', 'coordinated', 'standardized', 'updated', 'organized'],
    improved: ['improved', 'reduced', 'strengthened', 'accelerated', 'increased', 'stabilized'],
    led: ['trained', 'mentored', 'coordinated', 'educated', 'guided', 'precepted'],
    supported: ['administered', 'charted', 'triaged', 'ambulated', 'monitored', 'assisted'],
    analyzed: ['assessed', 'monitored', 'reviewed', 'documented', 'reported', 'identified'],
  },
  technical: {
    built: ['built', 'developed', 'implemented', 'deployed', 'automated', 'integrated'],
    improved: ['optimized', 'reduced', 'increased', 'hardened', 'refactored', 'accelerated'],
    led: ['led', 'architected', 'coordinated', 'mentored', 'owned', 'planned'],
    supported: ['maintained', 'debugged', 'resolved', 'supported', 'operated', 'secured'],
    analyzed: ['analyzed', 'profiled', 'investigated', 'measured', 'monitored', 'validated'],
  },
  leadership: {
    built: ['established', 'created', 'launched', 'designed', 'implemented', 'formalized'],
    improved: ['improved', 'transformed', 'expanded', 'strengthened', 'raised', 'reduced'],
    led: ['led', 'managed', 'directed', 'coached', 'aligned', 'supervised'],
    supported: ['partnered', 'advised', 'enabled', 'supported', 'guided', 'represented'],
    analyzed: ['evaluated', 'forecasted', 'prioritized', 'reported', 'audited', 'assessed'],
  },
  achievement: {
    built: ['launched', 'built', 'delivered', 'created', 'implemented', 'designed'],
    improved: ['increased', 'reduced', 'accelerated', 'grew', 'improved', 'exceeded'],
    led: ['led', 'owned', 'drove', 'directed', 'championed', 'orchestrated'],
    supported: ['delivered', 'resolved', 'served', 'protected', 'supported', 'maintained'],
    analyzed: ['identified', 'uncovered', 'measured', 'validated', 'ranked', 'reported'],
  },
}

export function verbsForTone(tone: BulletTone): string[] {
  return Object.values(VERB_BANKS[tone]).flat()
}
