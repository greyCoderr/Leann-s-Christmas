import { uid } from '../dom'

const R = 150, r = 61
const at = (rad: number, deg: number) => {
  const a = (deg - 90) * Math.PI / 180
  return [+(rad * Math.cos(a)).toFixed(1), +(rad * Math.sin(a)).toFixed(1)]
}
const pt = (p: number[]) => p.join(' ')

function point(i: number, label: string) {
  const d = i * 72
  const tip = at(R, d), a = at(r, d - 36), b = at(r, d + 36)
  const w1 = at(172, d - 35), w2 = at(172, d + 35), w0 = at(200, d)
  // ribs across each paper panel, like bamboo under papel de hapon
  const mix = (p: number[], q: number[], t: number) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t].map(v => +v.toFixed(1))
  const spine = [0, 0]
  const rib = (t: number) => `M${pt(mix(a, tip, t))}L${pt(mix(spine, tip, .42 + t * .58))}L${pt(mix(b, tip, t))}`
  return `<g class="point" data-i="${i}" tabindex="0" role="button" aria-label="${label}">
    <path class="hit" d="M0 0L${pt(w1)}L${pt(w0)}L${pt(w2)}Z"/>
    <path class="half half-a" d="M0 0L${pt(a)}L${pt(tip)}Z"/>
    <path class="half half-b" d="M0 0L${pt(b)}L${pt(tip)}Z"/>
    <path class="rib" d="${rib(.28)}${rib(.58)}M0 0L${pt(tip)}"/>
    <path class="edge" d="M0 0L${pt(a)}L${pt(tip)}L${pt(b)}Z"/>
  </g>`
}

const glow = (i: number) => {
  const d = i * 72
  return `<path class="glow" data-g="${i}" d="M0 0L${pt(at(r, d - 36))}L${pt(at(R, d))}L${pt(at(r, d + 36))}Z"/>`
}

/** Tassel: a bundle of golden strips tied in red. Quietly, fries. */
const tassel = (x: number, y: number, n: number) => {
  const f = [[-15, 13, 62], [-8, 6, 74], [0, 0, 68], [8, -6, 78], [15, -13, 60]]
  return `<g transform="translate(${x} ${y})"><g class="tassel t${n}">
    <path d="M0 -6V4" stroke="#7A5A96" stroke-width="2.5"/>
    ${f.map(([dx, rot, len]) => `<rect x="${dx * .55 - 3.6}" y="16" width="7.2" height="${len}" rx="1.4" fill="#F0C35A" stroke="#B57A1F" stroke-width="1" transform="rotate(${rot} ${dx * .55} 16)"/>`).join('')}
    <path d="M-12 4H12L10 20H-10Z" fill="#B8392B"/><path d="M-11 12H11" stroke="#F2E8D5" stroke-width="2.4"/>
  </g></g>`
}

export function parol(labels: string[]) {
  const id = uid('blur')
  const five = [0, 1, 2, 3, 4]
  const L = at(166, 222), Rr = at(166, 138)
  return `<svg class="parol" viewBox="-186 -186 372 412" role="group" aria-label="Parol">
    <defs><filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="17"/></filter></defs>
    <circle class="ring" r="166"/>
    ${tassel(L[0], L[1], 1)}${tassel(Rr[0], Rr[1], 2)}
    <g filter="url(#${id})">${five.map(glow).join('')}<circle class="glow glow-core" r="62"/></g>
    ${five.map(i => point(i, labels[i])).join('')}
    <path class="hub-lines" d="M${five.map(i => pt(at(34, i * 72))).join('L')}Z"/>
    <circle class="core" r="21"/>
  </svg>`
}
export function setLit(svg: Element, i: number, on: boolean) {
  svg.querySelector(`[data-i="${i}"]`)!.classList.toggle('lit', on)
  svg.querySelector(`[data-g="${i}"]`)!.classList.toggle('lit', on)
}
