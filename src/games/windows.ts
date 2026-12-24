import type { Game } from '../screens/game'
import { h, wait } from '../dom'
import { capizWindow } from '../art/things'
import { sittingCat } from '../art/cat'
import { content } from '../content'
import { earn, onDoubleTap } from '../eggs'

export const windows: Game = ({ stage, say, finish }) => {
  const el = h('<div class="street"></div>')
  let cat = -1, wrong = 0, over = false, alive = true, clue = 0
  const all = [0, 1, 2, 3, 4].map(i => {
    const b = h(`<button class="window" aria-label="Window ${i + 1}, closed">${capizWindow()}</button>`)
    b.addEventListener('click', () => tap(i, b))
    el.append(b)
    return b
  })
  async function tap(i: number, b: HTMLElement) {
    if (over || b.classList.contains('is-open')) return
    // the cat picks a window after the first tap, so there is always one clue to see
    if (cat < 0) do cat = Math.floor(Math.random() * 5); while (cat === i)
    b.classList.add('is-open')
    if (i === cat) {
      over = true
      all.forEach(w => w.classList.remove('hint-tail', 'hint-ears'))
      b.classList.add('has-cat'); b.setAttribute('aria-label', `Window ${i + 1}, the cat is here`)
      say('Found!')
      await wait(2100)
      if (alive) finish()
      return
    }
    b.setAttribute('aria-label', `Window ${i + 1}, empty`)
    say(wrong % 2 ? `Empty. Two ears, at window ${cat + 1}.` : 'Empty. But something moved.')
    const cls = wrong++ % 2 ? 'hint-ears' : 'hint-tail', w = all[cat]
    clearTimeout(clue)
    w.classList.remove('hint-tail', 'hint-ears')
    await wait(450)
    if (!alive || over) return
    w.classList.add(cls)
    w.setAttribute('aria-label', `Window ${cat + 1}, closed, ${cls === 'hint-tail' ? 'a tail' : 'an ear'} is showing`)
    clue = window.setTimeout(() => w.classList.remove(cls), 3200)
  }
  const toy = h(`<button class="toy" aria-label="A tiny cat figurine">${sittingCat('is-happy', 'Figurine')}</button>`)
  onDoubleTap(toy, () => earn('windows', content.eggs.amounts.windows))
  el.append(toy)
  stage.append(el)
  return () => { alive = false; clearTimeout(clue) }
}
