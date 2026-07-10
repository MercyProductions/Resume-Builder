/**
 * Each slice's migration chain: step[i] migrates a persisted state from
 * schema version (i + 1) to (i + 2). Schema version 1 is the baseline
 * shape (see docs/DATA_MODEL.md), so both chains start empty. Append a
 * step (and bump CURRENT_SCHEMA_VERSION in schema.ts) whenever a slice's
 * shape changes.
 */
export type MigrationStep = (state: unknown) => unknown

export function buildMigrate(steps: MigrationStep[]) {
  return (persistedState: unknown, fromVersion: number): unknown => {
    let state = persistedState
    for (let idx = fromVersion - 1; idx < steps.length; idx++) {
      const step = steps[idx]
      if (step) state = step(state)
    }
    return state
  }
}

export const profileMigrations: MigrationStep[] = []
export const resumesMigrations: MigrationStep[] = []
export const settingsMigrations: MigrationStep[] = []
