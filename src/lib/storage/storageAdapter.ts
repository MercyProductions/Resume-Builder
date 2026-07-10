import type { PersistStorage, StorageValue } from 'zustand/middleware'

/** Fires when a write is dropped because localStorage is full. UI (Phase 6+) subscribes to show a toast. */
export const quotaExceededBus = new EventTarget()
export const storageCorruptionBus = new EventTarget()

function isQuotaExceededError(err: unknown): boolean {
  return (
    err instanceof DOMException &&
    (err.name === 'QuotaExceededError' ||
      // Firefox uses this legacy name.
      err.name === 'NS_ERROR_DOM_QUOTA_REACHED')
  )
}

/** A Zustand persist storage backed by localStorage that swallows quota errors instead of crashing the app. */
export function createQuotaGuardedStorage<T>(): PersistStorage<T> {
  return {
    getItem: (name) => {
      const raw = localStorage.getItem(name)
      if (!raw) return null
      try {
        return JSON.parse(raw) as StorageValue<T>
      } catch {
        storageCorruptionBus.dispatchEvent(
          new CustomEvent('storage-corrupt', { detail: { name } }),
        )
        return null
      }
    },
    setItem: (name, value) => {
      try {
        localStorage.setItem(name, JSON.stringify(value))
      } catch (err) {
        if (isQuotaExceededError(err)) {
          quotaExceededBus.dispatchEvent(new CustomEvent('quota-exceeded', { detail: { name } }))
          return
        }
        throw err
      }
    },
    removeItem: (name) => localStorage.removeItem(name),
  }
}
