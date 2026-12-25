import { content } from '../content'
import { parol, setLit } from '../art/parol'
import { sleepingCat } from '../art/cat'
import { $, esc, h } from '../dom'
import { bell } from '../music'
import { litCount, state } from '../state'

/** Pointer and keyboard activation for the five points. */
export function wirePoints(svg: Element, open: (i: number) => void) {
  svg.querySelectorAll<SVGGElement>('.point').forEach(p => {
    const go = () => open(Number(p.dataset.i))
    p.addEventListener('click', go)
    p.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go() }
    })
  })
}
export const pointLabels = () =>
  content.games.map((g, i) => esc(`${g.title}, ${state.lit[i] ? 'lit' : 'not lit yet'}`))

export function parolScreen(root: HTMLElement, o: { open: (i: number) => void; justLit: number | null }) {
  const el = h(`<section class="screen home">
    <header><h1 tabindex="-1" data-focus>${content.greeting.map(esc).join('<br>')}</h1>
      <p class="muted">${esc(content.parolHint)}</p></header>
    ${parol(pointLabels())}
    <footer>${sleepingCat()}
      <p class="count" aria-live="polite">${litCount()} of 5 lit</p>
      <p class="joke muted">${esc(content.insideJoke)}</p></footer>
  </section>`)
  el.append(bell())
  root.append(el)
  const svg = $(el, '.parol')
  state.lit.forEach((on, i) => setLit(svg, i, on && i !== o.justLit))
  const t = o.justLit !== null ? setTimeout(() => setLit(svg, o.justLit!, true), 450) : 0
  wirePoints(svg, o.open)
  // the next unlit part breathes softly, to show where to tap
  const next = state.lit.indexOf(false)
  svg.querySelector(`[data-i="${next}"]`)?.classList.add('next')
  return () => clearTimeout(t)
}
