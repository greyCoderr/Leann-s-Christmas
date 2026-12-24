import type { Game } from '../screens/game'
import { $, h } from '../dom'
import { lamp } from '../art/things'

const HOLD = 4000, DRAIN = 14000, C = 2 * Math.PI * 140

export const lampGame: Game = ({ stage, say, finish }) => {
  const el = h(`<button class="hold" aria-label="Lamp. Press and hold for four seconds.">
    <svg class="hold-ring" viewBox="-150 -150 300 300" aria-hidden="true"><circle class="warmth" r="118"/><circle r="140" fill="none" stroke="#4A3566" stroke-width="7"/>
    <circle class="arc" r="140" fill="none" stroke="#F0C35A" stroke-width="7" stroke-linecap="round" transform="rotate(-90)" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg>${lamp()}</button>`)
  stage.append(el)
  const arc = $<SVGCircleElement>(el, '.arc')
  let warm = 0, held = false, over = false, raf = 0, last = 0, timer = 0

  const paint = () => {
    el.style.setProperty('--w', warm.toFixed(3))
    arc.style.strokeDashoffset = String(C * (1 - warm)); arc.style.opacity = warm > .004 ? '1' : '0'
  }
  const tick = (t: number) => {
    const dt = Math.min(60, t - (last || t)); last = t
    warm = held ? Math.min(1, warm + dt / HOLD) : Math.max(0, warm - dt / DRAIN)
    paint()
    if (warm >= 1) { over = true; el.classList.add('done'); say('Warm.'); timer = window.setTimeout(finish, 1500); return }
    raf = held || warm > 0 ? requestAnimationFrame(tick) : 0
  }
  const set = (on: boolean) => {
    if (over) return
    held = on
    if (on && !raf) { last = 0; raf = requestAnimationFrame(tick) }
  }
  el.addEventListener('pointerdown', e => { el.setPointerCapture(e.pointerId); set(true) })
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture', 'blur']) el.addEventListener(t, () => set(false))
  el.addEventListener('contextmenu', e => e.preventDefault())
  el.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); set(true) } })
  el.addEventListener('keyup', () => set(false))

  paint()
  return () => { over = true; cancelAnimationFrame(raf); clearTimeout(timer) }
}
