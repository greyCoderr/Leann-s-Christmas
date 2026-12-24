import type { Game } from '../screens/game'
import { content } from '../content'
import { animate, h } from '../dom'

/** Stand-in picture until the real photo is added. */
const blank = () => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="900" height="900">
  <path fill="#7A5A96" d="M0 0h300v300H0z"/><path fill="#4A3566" d="M0 205h300v95H0z"/><circle cx="150" cy="132" r="112" fill="none" stroke="#CDBFDC" stroke-width="5"/>
  <path fill="#E8A33D" stroke="#F2E8D5" stroke-width="4" stroke-linejoin="round" d="M150 30l24 69 73 2-58 44 21 70-60-42-60 42 21-70-58-44 73-2z"/>
  <text x="150" y="278" font-family="sans-serif" font-weight="700" font-size="34" fill="#F2E8D5" text-anchor="middle">[PHOTO_1]</text></svg>`)

export const puzzle: Game = ({ stage, say, finish }) => {
  const N = 9
  let order: number[]
  do {
    order = [...Array(N).keys()]
    for (let i = N - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]] }
  } while (order.some((p, i) => p === i)) // every piece starts out of place

  const el = h('<div class="puzzle" role="group" aria-label="Photo in nine pieces"></div>')
  const cells = order.map((_, i) => {
    const b = h('<button class="piece"></button>') as HTMLButtonElement
    b.addEventListener('click', () => tap(i))
    el.append(b)
    return b
  })
  const paint = (url: string) => cells.forEach(c => { c.style.backgroundImage = `url("${url}")` })
  const place = () => cells.forEach((c, i) => {
    const p = order[i]
    c.style.backgroundPosition = `${(p % 3) * 50}% ${Math.floor(p / 3) * 50}%`
    c.setAttribute('aria-label', `Place ${i + 1}, holding piece ${p + 1}`)
    c.setAttribute('aria-pressed', String(i === picked))
  })
  let picked = -1, busy = false, timer = 0
  const img = new Image()
  paint(blank())
  if (content.puzzle.photo) { img.onload = () => paint(content.puzzle.photo); img.src = content.puzzle.photo }

  async function tap(i: number) {
    if (busy) return
    if (picked < 0 || picked === i) { picked = picked === i ? -1 : i; return place() }
    const a = picked, ra = cells[a].getBoundingClientRect(), rb = cells[i].getBoundingClientRect()
    picked = -1; busy = true
    ;[order[a], order[i]] = [order[i], order[a]]
    place()
    const dx = rb.left - ra.left, dy = rb.top - ra.top
    const slide = (c: Element, x: number, y: number) => animate(c, [{ transform: `translate(${x}px,${y}px)`, zIndex: 2 }, { transform: 'none', zIndex: 2 }], { duration: 320 })
    slide(cells[a], dx, dy)
    await slide(cells[i], -dx, -dy).finished
    busy = false
    if (order.every((p, k) => p === k)) {
      busy = true
      el.classList.add('whole')
      say('The photo is whole.')
      timer = window.setTimeout(finish, 1700)
    }
  }
  place()
  stage.append(el)
  return () => { clearTimeout(timer); img.onload = null }
}
