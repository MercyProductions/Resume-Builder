import { describe, expect, it } from 'vitest'
import { buildMigrate, type MigrationStep } from './migrations'

describe('buildMigrate', () => {
  it('returns state unchanged when there are no migration steps', () => {
    const migrate = buildMigrate([])
    const state = { foo: 'bar' }
    expect(migrate(state, 1)).toBe(state)
  })

  it('applies a single step when migrating from v1 to v2', () => {
    const v1ToV2: MigrationStep = (state) => ({
      ...(state as Record<string, unknown>),
      newField: 'added',
    })
    const migrate = buildMigrate([v1ToV2])
    expect(migrate({ foo: 'bar' }, 1)).toEqual({ foo: 'bar', newField: 'added' })
  })

  it('chains multiple steps in order', () => {
    const steps: MigrationStep[] = [
      (state) => ({ ...(state as object), step: 1 }),
      (state) => ({ ...(state as object), step: 2 }),
    ]
    const migrate = buildMigrate(steps)
    expect(migrate({}, 1)).toEqual({ step: 2 })
  })

  it('only applies remaining steps when starting partway through the chain', () => {
    const steps: MigrationStep[] = [
      (state) => ({ ...(state as object), from: 'v1' }),
      (state) => ({ ...(state as object), from: 'v2' }),
    ]
    const migrate = buildMigrate(steps)
    // Already at v2 — only the v2->v3 step should apply.
    expect(migrate({ existing: true }, 2)).toEqual({ existing: true, from: 'v2' })
  })
})
