import { site } from '../content/site.js'

// Browser storage can be missing or blocked (private mode, some embedded views), so every call is guarded.
const key = (k) => `${site.id}:${k}`

export const local = {
  get(k, fallback) {
    try {
      const raw = window.localStorage.getItem(key(k))
      return raw ? JSON.parse(raw) : fallback
    } catch {
      return fallback
    }
  },
  set(k, value) {
    try {
      window.localStorage.setItem(key(k), JSON.stringify(value))
    } catch {
      /* storage unavailable: keep working in memory */
    }
  },
  remove(k) {
    try {
      window.localStorage.removeItem(key(k))
    } catch {
      /* ignore */
    }
  },
}

export const session = {
  get(k, fallback = '') {
    try {
      return window.sessionStorage.getItem(key(k)) ?? fallback
    } catch {
      return fallback
    }
  },
  set(k, value) {
    try {
      window.sessionStorage.setItem(key(k), value)
    } catch {
      /* ignore */
    }
  },
}
