import { content } from '../content'
import { $, esc, h, type Cleanup } from '../dom'
import { earn, onHold } from '../eggs'
import { closeIcon } from '../art/things'
import { misty } from '../games/misty'
import { puzzle } from '../games/puzzle'
import { feed } from '../games/feed'
import { windows } from '../games/windows'
import { lampGame } from '../games/lamp'

export interface GameCtx {
  stage: HTMLElement
  /** short status line, also read aloud by screen readers */
  say: (s: string) => void
  finish: () => void
}
export type Game = (ctx: GameCtx) => Cleanup

const GAMES: Game[] = [misty, puzzle, feed, windows, lampGame]

export function gameScreen(root: HTMLElement, i: number, o: { close: () => void; finish: () => void }) {
  const g = content.games[i]
  const el = h(`<section class="screen game game-${i}">
    <header class="game-head"><h2 tabindex="-1" data-focus>${esc(g.title)}</h2>
      <button class="icon" aria-label="Close">${closeIcon}</button></header>
    <p class="muted how" aria-live="polite">${esc(g.how)}</p>
    <div class="stage"></div>
    <footer class="game-foot"><button class="link skip" hidden>Skip</button></footer>
  </section>`)
  root.append(el)
  let over = false
  const finish = () => { if (!over) { over = true; o.finish() } }
  $(el, '.icon').addEventListener('click', o.close)
  const skip = $<HTMLButtonElement>(el, '.skip')
  skip.addEventListener('click', finish)
  const t = i === 0 ? 0 : setTimeout(() => { skip.hidden = false }, 30_000) // no skip on the misty window
  let stopHold: Cleanup = () => {}
  if (i === 4) { // hidden: hold only the word "light" in the title for 3 seconds
    const h2 = $(el, 'h2')
    h2.innerHTML = esc(g.title).replace(/light/i, w => `<span class="hold-word">${w}</span>`)
    const word = h2.querySelector<HTMLElement>('.hold-word')
    if (word) stopHold = onHold(word, 3000, () => earn('lamp', content.eggs.amounts.lamp))
  }

  let stop: Cleanup = () => {}
  try {
    stop = GAMES[i]({ stage: $(el, '.stage'), say: s => { $(el, '.how').textContent = s }, finish })
  } catch (err) {
    console.error(err)
    setTimeout(finish) // a broken game must never block her: go straight to the reward
  }
  return () => { over = true; clearTimeout(t); stopHold(); stop() }
}
