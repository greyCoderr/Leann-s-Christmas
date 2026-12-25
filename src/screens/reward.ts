import { content } from '../content'
import { $, animate, esc, h, lines, print, wait } from '../dom'
import { capizWindow, giftBox, lamp, paperSvg } from '../art/things'
import { sittingCat } from '../art/cat'
import { save, state } from '../state'
import { earn, onDoubleTap, unlockSound } from '../eggs'

/** Old brown paper with handwriting: used for the short note and the final letter. */
export function paper(t: { greeting: string; body: string; signOff: string } = content.note) {
  const el = h(`<div class="paper">${paperSvg()}<div class="paper-text">
    <p>${esc(t.greeting)}</p><p>${lines(t.body)}</p><p>${esc(t.signOff)}</p></div></div>`)
  // redraw the sheet whenever the text makes it taller, so tears and folds never stretch
  new ResizeObserver(() => {
    const w = el.offsetWidth, tall = el.offsetHeight
    if (!w) return
    $(el, '.paper-bg').replaceWith(h(paperSvg(w, tall)))
    el.classList.toggle('long', tall > 700)
  }).observe(el)
  return el
}

const tag = (text: string) => h(`<div class="tag-wrap"><svg class="string" viewBox="0 0 60 44" aria-hidden="true"><path d="M30 42C13 27 15 3 30 3C45 3 47 27 30 42Z" fill="none" stroke="#B8392B" stroke-width="2.4" stroke-linecap="round"/></svg>
  <div class="tag"><p>${esc(text)}</p></div></div>`)

const BUILD: ((body: HTMLElement, ready: () => void) => string)[] = [
  (body, ready) => { body.append(paper()); ready(); return content.note.title },

  (body, ready) => {
    const c = content.puzzle
    const gift = tag(c.gift)
    // hidden: double-tap the red string loop on the tag
    const loop = h('<button class="loop" aria-label="The red string"></button>')
    onDoubleTap(loop, () => earn('puzzle', content.eggs.amounts.puzzle))
    gift.append(loop)
    body.append(print(c.photo, c.alt, '[PHOTO_1]', '', 'big'), gift)
    ready()
    return c.title
  },

  (body, ready) => {
    const c = content.cat
    body.append(h(sittingCat('is-happy small', 'A full, happy cat')))
    const pair = h('<div class="pair"></div>')
    pair.append(print(c.photoOfHer, c.photoOfHerCaption, '[PHOTO_2]', c.photoOfHerCaption),
      print(c.photoOfCat, c.photoOfCatCaption, '[PHOTO_3]', c.photoOfCatCaption))
    const box = h(`<button class="box" aria-label="Open the gift">${giftBox()}<span class="muted">Tap the gift</span></button>`)
    const out = h(`<div class="box-out" aria-live="polite"></div>`)
    body.append(pair, box, out)
    const reveal = () => {
      box.classList.add('open'); box.setAttribute('aria-label', 'The gift is open')
      out.append(tag(c.gift))
      ready()
    }
    const open = async (amount: number) => {
      if (box.classList.contains('open')) return earn('gift', amount) // open already: show the envelope again
      box.classList.add('open')
      save({ boxOpen: true })
      await wait(550)
      if (!box.isConnected) return
      reveal()
      earn('gift', amount)
      out.scrollIntoView({ block: 'center' })
    }
    // one tap or two: wait a moment after the first to see which it is
    let first = 0
    const { giftOneTap, giftDoubleTap } = content.eggs.amounts
    box.style.touchAction = 'manipulation'
    if (state.boxOpen) reveal()
    box.addEventListener('click', () => {
      unlockSound()
      if (first) { clearTimeout(first); first = 0; open(giftDoubleTap) }
      else first = window.setTimeout(() => { first = 0; open(giftOneTap) }, 450)
    })
    return c.title
  },

  (body, ready) => {
    const c = content.windows
    const w = h(`<div class="big-window is-open has-cat" role="img" aria-label="The cat looking out of an open window">${capizWindow()}</div>`)
    body.append(w, tag(c.gift))
    ready()
    return c.title
  },

  (body, ready) => {
    const c = content.promise
    body.append(h(`<div class="lamp-lit">${lamp()}</div>`), h(`<p class="promise">${lines(c.text)}</p>`))
    ready()
    return c.title
  },
]

export function rewardScreen(root: HTMLElement, i: number, o: { label: string; leave: () => void }) {
  const el = h(`<section class="screen reward reward-${i}"><h2 tabindex="-1" data-focus></h2><div class="reward-body"></div>
    <button class="btn" hidden>${esc(o.label)}</button></section>`)
  root.append(el)
  const btn = $<HTMLButtonElement>(el, ':scope > .btn')
  btn.addEventListener('click', o.leave, { once: true })
  $(el, 'h2').textContent = BUILD[i]($(el, '.reward-body'), () => { btn.hidden = false })
  animate($(el, '.reward-body'), [{ opacity: 0 }, { opacity: 1 }], { duration: 600 })
}
