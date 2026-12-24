export type Cleanup = () => void

export function h(html: string): HTMLElement {
  const t = document.createElement('template')
  t.innerHTML = html.trim()
  return t.content.firstElementChild as HTMLElement
}
export const $ = <T extends Element = HTMLElement>(root: ParentNode, sel: string) =>
  root.querySelector(sel) as T

export const esc = (s: string) =>
  s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!)
export const lines = (s: string) => esc(s).replace(/\n/g, '<br>')

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Web Animations helper: jumps to the end state when she prefers reduced motion. */
export function animate(el: Element, frames: Keyframe[], opts: KeyframeAnimationOptions) {
  const o = calm() ? { ...opts, duration: 1, delay: 0, iterations: 1 } : opts
  return el.animate(frames, { easing: 'ease-in-out', ...o })
}
export const wait = (ms: number) => new Promise<void>(r => setTimeout(r, ms))

let n = 0
export const uid = (p: string) => `${p}${++n}`

/** A print with a cream border. Falls back to a labelled blank if the photo is missing. */
export function print(src: string, alt: string, marker: string, caption = '', cls = '') {
  const blank = `<div class="blank">${esc(marker)}</div>`
  const el = h(`<figure class="print ${cls}">
    <div class="print-photo">${src ? `<img src="${esc(src)}" alt="${esc(alt)}">` : blank}</div>
    ${caption ? `<figcaption>${esc(caption)}</figcaption>` : ''}</figure>`)
  el.querySelector('img')?.addEventListener('error', () => { $(el, '.print-photo').innerHTML = blank })
  return el
}
