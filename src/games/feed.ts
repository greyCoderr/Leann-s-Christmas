import type { Game } from '../screens/game'
import { $, animate, h, wait } from '../dom'
import { content } from '../content'
import { sittingCatInner } from '../art/cat'
import { carton, fryStick } from '../art/things'

const FULL = 5
const MOUTH = { x: 195, y: 318 }

export const feed: Game = ({ stage, say, finish }) => {
  const el = h(`<div class="feed"><svg viewBox="0 0 390 468" role="img" aria-label="A hungry cat below a carton of fries">
    <g class="carton" tabindex="0" role="button" aria-label="Fries. Drag one, or press Enter." transform="translate(130 6) scale(1.3 1.36)">${carton()}<path d="M-6 -8H106V112H-6Z" fill="transparent"/></g>
    <g transform="translate(85 188) scale(.92)"><g class="cat">${sittingCatInner()}</g></g>
    <g class="held" style="display:none"><g class="held-in" transform="scale(1.4)">${fryStick(-5, -32, 64)}</g></g></svg></div>`)
  stage.append(el)
  const svg = $<SVGSVGElement>(el, 'svg'), box = $<SVGGElement>(el, '.carton'), cat = $<SVGGElement>(el, '.cat')
  const held = $<SVGGElement>(el, '.held'), inner = $<SVGGElement>(el, '.held-in'), pupils = $<SVGGElement>(el, '.pupils')
  let fed = 0, busy = false, alive = true, drag: number | null = null
  let pos = { x: 0, y: 0 }, from = { x: 0, y: 0 }, fry: SVGGElement | null = null

  const local = (e: PointerEvent) => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM()!.inverse())
  const near = () => Math.hypot(pos.x - MOUTH.x, pos.y - MOUTH.y) < 92
  const look = () => {
    const dx = pos.x - 195, dy = pos.y - 278, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 90)
    pupils.setAttribute('transform', `translate(${(dx / d * 6 * k).toFixed(1)} ${(dy / d * 5 * k).toFixed(1)})`)
  }
  const move = (x: number, y: number) => {
    pos = { x, y }
    held.setAttribute('transform', `translate(${x} ${y}) rotate(12)`)
    look(); cat.classList.toggle('is-open-mouth', near())
  }
  /** takes the fry closest to the finger, so aiming never has to be exact */
  const take = (x: number) => {
    const left = [...box.querySelectorAll<SVGGElement>('.fry:not(.gone)')]
    const cx = (f: SVGGElement) => { const r = f.getBBox(); return 130 + (r.x + 5) * 1.3 }
    fry = left.sort((a, b) => Math.abs(cx(a) - x) - Math.abs(cx(b) - x))[0] ?? null
    if (!fry) return false
    from = { x: cx(fry), y: 48 }
    fry.classList.add('gone'); held.style.display = ''
    return true
  }
  const glide = (to: { x: number; y: number }, ms: number) => new Promise<void>(done => {
    const a = { ...pos }, t0 = performance.now()
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / ms), e = k * k * (3 - 2 * k)
      move(a.x + (to.x - a.x) * e, a.y + (to.y - a.y) * e)
      k < 1 && alive ? requestAnimationFrame(step) : done()
    }
    requestAnimationFrame(step)
  })

  async function eat() {
    busy = true
    await glide({ x: MOUTH.x, y: MOUTH.y + 34 }, 180)
    cat.classList.remove('is-open-mouth')
    for (const s of [.66, .33, 0]) { // three bites
      inner.setAttribute('transform', `translate(0 ${-45 * (1 - s)}) scale(1.4 ${(1.4 * s).toFixed(2)})`)
      const head = $(cat, '.cat-head')
      animate(head, [{ transform: 'none' }, { transform: 'translateY(5px)' }, { transform: 'none' }], { duration: 210 })
      await wait(230)
    }
    held.style.display = 'none'; inner.setAttribute('transform', 'scale(1.4)')
    pupils.removeAttribute('transform')
    if (!alive) return
    fed++
    await react(fed)
    if (!alive) return
    if (fed === FULL) {
      say(`${content.cat.title}.`)
      await wait(1500)
      if (alive) finish()
    } else busy = false
  }

  /** a different little reaction to each fry */
  async function react(n: number) {
    const spin = (sel: string, deg: number, ms: number, times = 2) =>
      animate($(cat, sel), [{ transform: 'rotate(0)' }, { transform: `rotate(${deg}deg)` }, { transform: 'rotate(0)' }], { duration: ms, iterations: times })
    if (n === 1) spin('.ear-l', -9, 220)
    if (n === 2) spin('.tail', 7, 420)
    if (n === 3) { cat.classList.add('is-happy'); await wait(650); cat.classList.remove('is-happy') }
    if (n === 4) { spin('.ear-l', -8, 200, 3); spin('.ear-r', 8, 200, 3); spin('.tail', -6, 380) }
    if (n === FULL) {
      cat.classList.add('is-happy')
      animate($(cat, '.cat-head'), [{ transform: 'none' }, { transform: 'rotate(-5deg) translateY(4px)' }], { duration: 700, fill: 'forwards' })
      spin('.tail', 7, 900)
    }
    await wait(450)
  }

  box.addEventListener('pointerdown', e => {
    if (busy || drag !== null) return
    const p = local(e)
    if (!take(p.x)) return
    drag = e.pointerId; svg.setPointerCapture(e.pointerId)
    move(p.x, p.y - 34) // held a little above the finger so she can see it
  })
  svg.addEventListener('pointermove', e => { if (e.pointerId === drag) { const p = local(e); move(p.x, p.y - 34) } })
  const drop = async (e: PointerEvent) => {
    if (e.pointerId !== drag) return
    drag = null
    if (e.type === 'pointerup' && near()) return eat()
    busy = true
    await glide(from, 300)
    held.style.display = 'none'; fry?.classList.remove('gone'); pupils.removeAttribute('transform')
    busy = false
  }
  svg.addEventListener('pointerup', drop); svg.addEventListener('pointercancel', drop)

  box.addEventListener('keydown', async e => { // keyboard only
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    if (busy || drag !== null || !take(195)) return
    busy = true
    move(from.x, from.y)
    await glide(MOUTH, 650)
    if (alive) eat()
  })
  return () => { alive = false }
}
