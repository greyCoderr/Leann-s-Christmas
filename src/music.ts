/* Background music, on by default. Starts by itself where the browser allows it, otherwise
   with her first tap anywhere (phones block sound before that). It loops,
   and pauses when she leaves the page. The bell on the parol screen turns it on and off. */
import { content } from './content'
import { h } from './dom'

const KEY = 'herparol_music'
const file = content.music.file
const song = file ? new Audio() : null
if (song) { song.loop = true; song.preload = 'none'; song.src = file }

let wanted = true
try { wanted = localStorage.getItem(KEY) !== 'off' } catch { /* ignore */ }

const play = () => { song?.play().catch(() => { /* blocked or missing: stay silent */ }) }

export function startMusicOnFirstTap() {
  if (!song) return
  const first = (e: Event) => {
    if ((e.target as Element).closest?.('.bell')) return // the bell decides for itself
    if (wanted && song.paused) play()
  }
  document.addEventListener('click', first)
  song.addEventListener('playing', () => document.removeEventListener('click', first), { once: true })
  let resume = false
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { resume = !song.paused; song.pause() }
    else if (resume && wanted) play()
  })
  if (wanted) play() // on by default
}

export function bell(): HTMLElement | string {
  if (!song) return ''
  const b = h(`<button class="bell"><svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">
    <path class="bell-body" d="M16 5C10.500 5 8.500 9 8.500 14C8.500 19 7 21 5 23.500H27C25 21 23.500 19 23.500 14C23.500 9 21.500 5 16 5Z" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M16 2.500V5M13 26.500Q16 30 19 26.500" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    <path class="bell-off" d="M5 5L27 28" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>`)
  const show = () => {
    b.classList.toggle('on', wanted)
    b.setAttribute('aria-label', wanted ? content.music.stop : content.music.play)
  }
  b.addEventListener('click', () => {
    wanted = song.paused
    try { localStorage.setItem(KEY, wanted ? 'on' : 'off') } catch { /* ignore */ }
    if (wanted) play(); else song.pause()
    show()
  })
  song.addEventListener('play', show); song.addEventListener('pause', show)
  show()
  return b
}
