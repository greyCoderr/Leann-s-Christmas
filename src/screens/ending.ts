import { content } from '../content'
import { parol, setLit } from '../art/parol'
import { sleepingCat } from '../art/cat'
import { $, calm, esc, h, wait } from '../dom'
import { bell } from '../music'
import { save, state } from '../state'
import { pointLabels, wirePoints } from './parol'
import { paper } from './reward'
import { peso, totalEarned } from '../eggs'
import { sendTotalEmail } from '../email'

export function endingScreen(root: HTMLElement, o: { open: (i: number) => void; restart: () => void }) {
  const total = totalEarned()
  const el = h(`<section class="screen ending">
    <div class="finale">${parol(pointLabels())}${sleepingCat()}</div>
    <div class="after">
      <h1 tabindex="-1">${content.greeting.map(esc).join('<br>')}</h1>
      <section class="letter"><h2>${esc(content.letter.title)}</h2></section>
      <section class="total">${total ? `<h2>${esc(content.eggs.totalTitle)}</h2><strong>${peso(total)}</strong><p>${esc(content.eggs.totalNote)}</p>`
        : `<p class="muted">${esc(content.eggs.totalNone)}</p>`}</section>
      <button class="link again">Start again</button>
    </div></section>`)
  el.append(bell())
  root.append(el)
  $(el, '.letter').append(paper(content.letter))
  $(el, '.again').addEventListener('click', o.restart)

  const svg = $(el, '.parol'), cat = $(el, '.sleeper')
  wirePoints(svg, o.open)
  let alive = true
  const wake = () => { cat.classList.remove('is-asleep'); cat.setAttribute('aria-label', 'The cat is awake') }
  const all = () => { for (let i = 0; i < 5; i++) setLit(svg, i, true); svg.classList.add('all-lit'); wake(); el.classList.add('shown') }

  if (state.ended || calm()) { all(); save({ ended: true }); sendTotalEmail() }
  else (async () => {
    el.classList.add('playing')
    await wait(900)
    for (let i = 0; i < 5 && alive; i++) { setLit(svg, i, true); await wait(650) }
    await wait(350); if (!alive) return
    svg.classList.add('all-lit')
    await wait(1500); if (!alive) return
    wake()
    await wait(1300); if (!alive) return
    el.classList.remove('playing'); el.classList.add('shown')
    save({ ended: true })
    sendTotalEmail()
  })()
  return () => { alive = false; }
}
