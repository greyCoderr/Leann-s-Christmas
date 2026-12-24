const KEY = 'herparol_progress'

interface Progress {
  lit: boolean[]
  /** game finished, but she left before lighting the point */
  done: boolean[]
  boxOpen: boolean
  /** the ending sequence has already played */
  ended: boolean
}

const fresh = (): Progress => ({
  lit: Array(5).fill(false),
  done: Array(5).fill(false),
  boxOpen: false,
  ended: false,
})

function load(): Progress {
  try {
    const p = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    if (p && p.lit?.length === 5 && p.done?.length === 5) return { ...fresh(), ...p }
  } catch { /* storage blocked: play without saving */ }
  return fresh()
}

export const state: Progress = load()

export function save(change: Partial<Progress> = {}) {
  Object.assign(state, change)
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* ignore */ }
}
export function markDone(i: number) { state.done[i] = true; save() }
export function markLit(i: number) { state.lit[i] = true; save() }
export const litCount = () => state.lit.filter(Boolean).length
export const reset = () => save(fresh())
