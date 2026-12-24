import { uid } from '../dom'
import { dangleTail, peekEars, peekingCat } from './cat'

/* ---------- fries ---------- */
export const FRIES = [
  [16, 14, 52, -16], [27, 4, 62, -9], [37, 16, 50, -3], [45, 0, 66, 0], [55, 12, 54, 5], [64, 5, 60, 11], [73, 18, 48, 17],
]
export const fryStick = (x: number, y: number, len: number) =>
  `<rect x="${x}" y="${y}" width="10" height="${len}" rx="1.6" fill="#F0C35A" stroke="#B57A1F" stroke-width="1.4"/>
   <path d="M${x + 7.2} ${y + 4}V${y + len - 4}" stroke="#D9A23C" stroke-width="1.8"/><path d="M${x + 1.5} ${y + 1.5}h7" stroke="#E8A33D" stroke-width="2"/>`
/** Red carton with a cream stripe, 100 x 110. */
export const carton = () => `
  <path d="M14 50Q50 60 86 50L80 70H20Z" fill="#7E251C"/>
  ${FRIES.map(([x, y, len, rot], i) => `<g class="fry" data-f="${i}" transform="rotate(${rot} ${x + 5} 66)">${fryStick(x, y, len + 14)}</g>`).join('')}
  <path d="M10 45Q50 73 90 45L77 107H23Z" fill="#B8392B" stroke="#F2E8D5" stroke-width="2" stroke-linejoin="round"/>
  <path d="M17.6 76Q50 93 82.4 76L79.2 91Q50 105 20.8 91Z" fill="#F2E8D5"/>`

/* ---------- capiz window: 160 x 214 ---------- */
const SHELL = ['#CDBFDC', '#D8CCE3', '#C3B2D5', '#E3DAE6', '#CFC0DE']
const pane = (x: number, seed: number) => {
  let s = ''
  for (let c = 0; c < 3; c++) for (let k = 0; k < 5; k++)
    s += `<rect x="${x + 4 + c * 16.4}" y="${66 + k * 16.6}" width="15" height="15.2" fill="${SHELL[(c * 3 + k * 2 + seed) % 5]}"/>`
  return `<rect x="${x}" y="62" width="57" height="90" fill="#8A5A34"/>${s}
    <rect x="${x + 1.5}" y="63.5" width="54" height="87" fill="none" stroke="#A9703C" stroke-width="3.4"/>`
}
export function capizWindow() {
  const id = uid('clip')
  let scallop = 'M4 50'
  for (let i = 0; i < 8; i++) scallop += `a9.5 8 0 0 0 19 0`
  const stripes = [0, 2, 4, 6].map(i => {
    const t = 22 + i * 14.5, b = 4 + i * 19
    return `<path d="M${t} 14H${t + 14.5}L${b + 19} 50H${b}Z"/><path d="M${b} 50a9.5 8 0 0 0 19 0Z"/>`
  }).join('')
  return `<svg class="capiz" viewBox="0 0 160 214" aria-hidden="true">
    <defs><clipPath id="${id}"><rect x="23" y="62" width="114" height="90"/></clipPath></defs>
    <path d="M14 50H146V166H14Z" fill="#A9703C"/><path d="M14 50V166M146 50V166" stroke="#7D4F28" stroke-width="3"/>
    <rect x="23" y="62" width="114" height="90" fill="#160F20"/>
    <path d="M23 62H137V70H23Z" fill="#0F0A17"/>
    <g clip-path="url(#${id})">
      <g class="inside-cat" transform="translate(29 73) scale(.425)">${peekingCat()}</g>
      <g class="pane pane-l">${pane(23, 1)}</g><g class="pane pane-r">${pane(80, 3)}</g>
      <g transform="translate(48 113)">${peekEars()}</g>
    </g>
    <path d="M23 153.5H137M23 61H137" stroke="#7D4F28" stroke-width="3"/>
    <g transform="translate(112 170) scale(.5)">${dangleTail()}</g>
    <path d="M22 178L30 168H38V178ZM122 178V168H130L138 178Z" fill="#7D4F28"/>
    <path d="M5 160H155V171H5Z" fill="#C48A52"/><path d="M5 169.5H155" stroke="#7D4F28" stroke-width="3"/>
    <path d="M22 14H138L156 50H4Z" fill="#B8392B"/><path d="${scallop}Z" fill="#B8392B"/>
    <g fill="#9A2C20">${stripes}</g><path d="M20 12H140" stroke="#F2E8D5" stroke-width="4" stroke-linecap="round"/>
  </svg>`
}

/* ---------- gift box: 120 x 124 ---------- */
export const giftBox = () => `<svg class="gift" viewBox="0 -14 120 138" aria-hidden="true">
  <path d="M18 56H102V116H18Z" fill="#B8392B"/><path d="M18 56H102V64H18Z" fill="#8F2A1F"/><path d="M52 56H68V116H52Z" fill="#F0C35A"/>
  <g class="lid"><path d="M11 36H109V58H11Z" fill="#C9473A"/><path d="M52 36H68V58H52Z" fill="#F0C35A"/>
  <path d="M59 36C22 38 20 6 42 12C54 16 58 28 60 36C62 28 66 16 78 12C100 6 98 38 61 36Z" fill="#F0C35A"/><path d="M54 33C38 33 32 20 43 20M66 33C82 33 88 20 77 20" fill="none" stroke="#B57A1F" stroke-width="2.4" stroke-linecap="round"/></g>
</svg>`

/* ---------- old brown paper with torn edges, drawn to the size it is given ---------- */
export function paperSvg(W = 340, H = 480) {
  // fixed pseudo-random so the tear looks the same every time
  let s = 7
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647
  const edge = (len: number, f: (t: number, j: number) => number[]) => {
    const n = Math.round(len / 11.4)
    return Array.from({ length: n }, (_, i) => f(i / n, 3 + rnd() * 5 + (rnd() > .86 ? 6 : 0)).map(v => v.toFixed(1)).join(' '))
  }
  const p = [
    ...edge(W, (t, j) => [6 + t * (W - 12), j]), ...edge(H, (t, j) => [W - j, 6 + t * (H - 12)]),
    ...edge(W, (t, j) => [W - 6 - t * (W - 12), H - j]), ...edge(H, (t, j) => [j, H - 6 - t * (H - 12)]),
  ]
  const d = `M${p.join('L')}Z`
  const parts = Math.max(3, Math.round(H / 165))
  let folds = ''
  for (let i = 1; i < parts; i++) {
    const y = H * i / parts, k = i % 2 ? -3 : 3
    folds += `<path d="M9 ${y}L${W - 9} ${y + k}" stroke="#A88456" stroke-width="1.6"/><path d="M9 ${y + 2}L${W - 9} ${y + k + 2}" stroke="#D9BB8F" stroke-width="1.4"/>`
  }
  const sx = W - 68, sy = H - 76
  return `<svg class="paper-bg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
    <path d="${d}" fill="#8C6A43"/><path d="${d}" fill="#C9A676" transform="translate(3.4 3.6) scale(${(W - 6.8) / W} ${(H - 7.2) / H})"/>
    ${folds}<path d="M${W / 2 + 1} 9L${W / 2 - 1} ${H - 9}" stroke="#B8935F" stroke-width="1.1"/>
    <circle cx="${sx}" cy="${sy}" r="34" fill="#8C6A43" opacity=".16"/><circle cx="${sx}" cy="${sy}" r="34" fill="none" stroke="#8C6A43" stroke-width="3.4" opacity=".3"/>
    <ellipse cx="52" cy="38" rx="9" ry="7" fill="#8C6A43" opacity=".18"/><circle cx="${sx - 50}" cy="${sy + 42}" r="4" fill="#8C6A43" opacity=".25"/>
  </svg>`
}

/* ---------- oil lamp: 160 x 210 ---------- */
export const lamp = () => `<svg class="lamp" viewBox="0 0 160 210" aria-hidden="true">
  <path d="M56 22H104V30H56Z" fill="#A9703C"/>
  <path d="M60 30C60 56 40 66 40 98C40 122 52 134 58 142H102C108 134 120 122 120 98C120 66 100 56 100 30Z" fill="#4A3566"/>
  <path class="lamp-warm" d="M60 30C60 56 40 66 40 98C40 122 52 134 58 142H102C108 134 120 122 120 98C120 66 100 56 100 30Z" fill="#E8A33D"/>
  <g class="flame"><path d="M80 66C96 90 100 100 100 112C100 126 91 134 80 134C69 134 60 126 60 112C60 100 64 90 80 66Z" fill="#F0C35A"/><path d="M80 94C88 106 90 112 90 118C90 126 86 130 80 130C74 130 70 126 70 118C70 112 72 106 80 94Z" fill="#F2E8D5"/></g>
  <path d="M60 30C60 56 40 66 40 98C40 122 52 134 58 142H102C108 134 120 122 120 98C120 66 100 56 100 30" fill="none" stroke="#F2E8D5" stroke-width="3"/>
  <path d="M52 142H108V152H52Z" fill="#C48A52"/><path d="M46 152H114C126 162 128 180 118 190H42C32 180 34 162 46 152Z" fill="#A9703C"/><path d="M36 190H124V200H36Z" fill="#7D4F28"/>
  <circle cx="120" cy="147" r="7" fill="#C48A52"/><path d="M42 172H118" stroke="#7D4F28" stroke-width="3"/>
</svg>`

export const closeIcon = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M5 5L19 19M19 5L5 19" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
