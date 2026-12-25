/* Hidden earnings: one per game. Amounts and wording live in content.ts. */
import { content } from './content'
import { $, animate, esc, h } from './dom'

export type Egg = 'misty' | 'puzzle' | 'gift' | 'windows' | 'lamp'
const KEY = 'herparol_earned'
const PLACE: Record<Egg, string> = {
  misty: 'Misty window', puzzle: 'Puzzle gift tag', gift: 'Gift box', windows: "Where's the cat?", lamp: 'Hold the light',
}

let earned: Partial<Record<Egg, number>> = {}
try { earned = JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {} } catch { /* play without saving */ }

export const hasEarned = (id: Egg) => earned[id] !== undefined
export const totalEarned = () => Object.values(earned).reduce((a, b) => a + b, 0)
export const peso = (n: number) => 'P' + n.toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
export const breakdown = () =>
  (Object.keys(PLACE) as Egg[]).filter(hasEarned).map(k => `${PLACE[k]}: ${peso(earned[k]!)}`).join('\n')

/** Each one counts once, even after "Start again". */
export function earn(id: Egg, amount: number) {
  const again = hasEarned(id)
  if (!again) {
    earned[id] = amount
    try { localStorage.setItem(KEY, JSON.stringify(earned)) } catch { /* ignore */ }
  }
  playSound()
  modal(PLACE[id], earned[id]!, again)
}

/** A red Christmas envelope (aguinaldo) with a slip of paper sliding out of it. */
function modal(place: string, amount: number, again: boolean) {
  if (document.querySelector('.earned')) return
  const c = content.eggs
  const d = h(`<dialog class="earned" aria-labelledby="earned-text"><div class="envelope">
    <svg class="env-back" viewBox="0 0 300 260" aria-hidden="true"><path d="M8 112L138 22Q150 14 162 22L292 112Z" fill="#7E251C"/><path d="M8 110H292V250H8Z" fill="#6B1E16"/></svg>
    <div class="slip" id="earned-text"><span>${esc(place)}</span><p>${esc(again ? c.already : c.message)}</p><strong>${peso(amount)}</strong></div>
    <svg class="env-front" viewBox="0 0 300 260" aria-hidden="true">
      <path d="M8 112L134 190Q150 200 166 190L292 112V246Q292 252 286 252H14Q8 252 8 246Z" fill="#B8392B"/>
      <path d="M11 250L128 187M289 250L172 187" stroke="#9A2C20" stroke-width="2" stroke-linecap="round"/>
      <path d="M8 112L134 190Q150 200 166 190L292 112" fill="none" stroke="#D0574A" stroke-width="2"/>
      <path transform="translate(150 215)" d="M0-19L4.7-6.4L18-5.9L7.6 2.5L11.2 15.4L0 8L-11.2 15.4L-7.6 2.5L-18-5.9L-4.7-6.4Z" fill="#F0C35A"/>
      <path transform="translate(150 215)" d="M0 0V-19M0 0L18-5.9M0 0L11.2 15.4M0 0L-11.2 15.4M0 0L-18-5.9" stroke="#B57A1F" stroke-width="1"/></svg>
  </div><button>${esc(c.button)}</button></dialog>`) as HTMLDialogElement
  // lifting the finger that opened it must not close it: wait for a new touch (detail 0 = keyboard)
  let touched = false
  d.addEventListener('pointerdown', () => { touched = true })
  d.addEventListener('click', e => {
    if ((touched || e.detail === 0) && !(e.target as Element).closest('.slip')) d.close()
  })
  d.addEventListener('close', () => d.remove())
  document.body.append(d)
  d.showModal()
  animate($(d, '.slip'), [{ transform: 'translateY(118px) rotate(0)' }, { transform: 'rotate(-1.4deg)' }], { duration: 480, fill: 'backwards', easing: 'cubic-bezier(.2,.7,.2,1)' })
}

/** Two quick taps. Written by hand because phones handle "dblclick" differently. */
export function onDoubleTap(el: HTMLElement, fn: () => void) {
  el.style.touchAction = 'manipulation' // no double-tap zoom, so no delay either
  let last = 0
  el.addEventListener('click', () => {
    unlockSound()
    const now = performance.now()
    if (now - last < 450) { last = 0; fn() } else last = now
  })
}

/** Press and keep holding. The word slowly warms up, and cools again if she lets go early. */
export function onHold(el: HTMLElement, ms: number, fn: () => void): () => void {
  let t = 0
  const stop = () => { clearTimeout(t); el.classList.remove('holding') }
  el.style.setProperty('--hold', ms + 'ms')
  el.addEventListener('pointerdown', e => {
    e.preventDefault()
    try { el.setPointerCapture(e.pointerId) } catch { /* ignore */ }
    stop()
    el.classList.add('holding')
    t = window.setTimeout(() => { stop(); fn() }, ms)
  })
  for (const e of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(e, stop)
  el.addEventListener('contextmenu', e => e.preventDefault())
  return stop
}

/* ---------- the little sound when an envelope opens (file set in content.ts) ---------- */
const chime = content.eggs.sound ? new Audio(content.eggs.sound) : null
if (chime) chime.preload = 'auto'
let ready = false

/** Phones only allow a sound that was first started by a tap, so call this inside a tap. */
export function unlockSound() {
  if (!chime || ready) return
  ready = true
  chime.muted = true
  chime.play().then(() => {
    if (!chime.muted) return // the real sound has already taken over
    chime.pause(); chime.currentTime = 0; chime.muted = false
  }).catch(() => { chime.muted = false; ready = false })
}
function playSound() {
  if (!chime) return
  chime.muted = false
  chime.currentTime = 0
  chime.play().catch(() => { /* ignore */ })
}
// A hold is not a tap, so get the sound ready on her very first tap anywhere.
document.addEventListener('click', unlockSound, { once: true })
