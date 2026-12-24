import type { Game } from '../screens/game'
import { paper } from '../screens/reward'
import { $, animate, h } from '../dom'
import { content } from '../content'
import { earn, onDoubleTap } from '../eggs'

const GOAL = .6

export const misty: Game = ({ stage, finish }) => {
  const el = h(`<div class="misty"><div class="glass"><canvas tabindex="0" role="button" aria-label="A misted window. Wipe it, or press Enter."></canvas><i class="bar v"></i><i class="bar h"></i></div><button class="peg" aria-label="A small brass peg"><i></i></button><div class="misty-sill"></div></div>`)
  $(el, '.glass').prepend(paper())
  stage.append(el)
  onDoubleTap($(el, '.peg'), () => earn('misty', content.eggs.amounts.misty))
  const cv = $<HTMLCanvasElement>(el, 'canvas'), g = cv.getContext('2d')!
  const box = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2)
  const W = box.width, H = box.height
  cv.width = W * dpr; cv.height = H * dpr; g.scale(dpr, dpr)

  // breath on cold glass: flat mist, then soft blotches and tiny beads
  g.fillStyle = '#CDBFDC'; g.fillRect(0, 0, W, H)
  for (let i = 0; i < 90; i++) {
    g.fillStyle = i % 2 ? 'rgba(242,232,213,.07)' : 'rgba(122,90,150,.06)'
    g.beginPath(); g.ellipse(Math.random() * W, Math.random() * H, 20 + Math.random() * 60, 14 + Math.random() * 40, Math.random() * 3, 0, 7); g.fill()
  }
  for (let i = 0; i < 420; i++) {
    g.fillStyle = i % 3 ? 'rgba(242,232,213,.4)' : 'rgba(122,90,150,.28)'
    g.beginPath(); g.arc(Math.random() * W, Math.random() * H, .5 + Math.random() * 1.5, 0, 7); g.fill()
  }

  // progress is tracked on a coarse grid, much cheaper than reading pixels
  const C = 24, Rw = 34, seen = new Uint8Array(C * Rw)
  const brush = Math.max(30, W * .1)
  let cleared = 0, over = false
  const timers: number[] = []
  g.globalCompositeOperation = 'destination-out'
  g.lineCap = g.lineJoin = 'round'; g.lineWidth = brush * 2
  g.shadowColor = '#000'; g.shadowBlur = 10 * dpr

  const wipe = (x0: number, y0: number, x1: number, y1: number) => {
    if (over) return
    g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 + .01, y1); g.stroke()
    const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / (brush / 2)) || 1
    for (let s = 0; s <= n; s++) {
      const x = x0 + (x1 - x0) * s / n, y = y0 + (y1 - y0) * s / n
      for (let r = 0; r < Rw; r++) for (let c = 0; c < C; c++) {
        const k = r * C + c
        if (!seen[k] && Math.hypot((c + .5) * W / C - x, (r + .5) * H / Rw - y) < brush) { seen[k] = 1; cleared++ }
      }
    }
    if (cleared / seen.length >= GOAL) {
      over = true
      animate(cv, [{ opacity: 1 }, { opacity: 0 }], { duration: 1100, fill: 'forwards' })
      timers.push(window.setTimeout(finish, 2000))
    }
  }

  let last: [number, number] | null = null
  const pos = (e: PointerEvent): [number, number] => {
    const r = cv.getBoundingClientRect()
    return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]
  }
  cv.addEventListener('pointerdown', e => { cv.setPointerCapture(e.pointerId); last = pos(e); wipe(...last, ...last) })
  cv.addEventListener('pointermove', e => { if (last) { const p = pos(e); wipe(...last, ...p); last = p } })
  for (const t of ['pointerup', 'pointercancel']) cv.addEventListener(t, () => { last = null })

  let row = 0
  cv.addEventListener('keydown', e => { // keyboard only: one strip per press
    if (e.key !== 'Enter' && e.key !== ' ') return
    e.preventDefault()
    const y = brush * .8 + row++ * brush * 1.7
    wipe(0, y, W, y + 8)
  })
  return () => { over = true; timers.forEach(clearTimeout) }
}
