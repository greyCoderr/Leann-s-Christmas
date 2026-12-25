import '@fontsource/young-serif/latin-400.css'
import '@fontsource/karla/latin-400.css'
import '@fontsource/karla/latin-700.css'
import '@fontsource/caveat/latin-500.css'
import './styles/base.css'
import './styles/parol.css'
import './styles/rewards.css'
import './styles/games.css'
import './styles/eggs.css'
import type { Cleanup } from './dom'
import { emailTest, forgetTotalEmail, sendOpenEmailOnce, sendTotalEmail } from './email'
import { unlockSound } from './eggs'
import { startMusicOnFirstTap } from './music'
import { litCount, markDone, markLit, reset, state } from './state'
import { parolScreen } from './screens/parol'
import { gameScreen } from './screens/game'
import { rewardScreen } from './screens/reward'
import { endingScreen } from './screens/ending'

const app = document.getElementById('app')!
let cleanup: Cleanup | void

function show(render: (root: HTMLElement) => Cleanup | void) {
  cleanup?.()
  app.replaceChildren()
  scrollTo(0, 0)
  cleanup = render(app)
  app.querySelector<HTMLElement>('[data-focus]')?.focus({ preventScroll: true })
}

/* The phone's back button returns to the parol instead of leaving the site. */
let inside = false
let fallback = 0
let justLit: number | null = null

function home() {
  clearTimeout(fallback)
  inside = false
  const fresh = justLit
  justLit = null
  if (litCount() === 5) {
    show(r => endingScreen(r, { open, restart }))
    sendTotalEmail() // right away, so closing the page during the lights cannot lose it
  }
  else show(r => parolScreen(r, { open, justLit: fresh }))
}

function open(i: number) {
  if (!inside) { try { history.pushState({ parol: 1 }, '') } catch { /* ignore */ } }
  inside = true
  if (state.lit[i] || state.done[i]) return reward(i)
  show(r => gameScreen(r, i, { close, finish: () => { markDone(i); reward(i) } }))
}

const reward = (i: number) => show(r => rewardScreen(r, i, state.lit[i]
  ? { label: 'Back to the parol', leave: close }
  : { label: 'Light this point', leave: () => { markLit(i); justLit = i; close() } }))

function close() {
  try { history.back() } catch { /* ignore */ }
  clearTimeout(fallback)
  fallback = window.setTimeout(() => { if (inside) home() }, 250) // some in-app browsers ignore back()
}
function restart() { reset(); forgetTotalEmail(); home() }

addEventListener('popstate', () => { if (inside) home() })

sendOpenEmailOnce()
home()
startMusicOnFirstTap()
document.addEventListener('click', unlockSound, { once: true }) // so a held egg can make a sound later
emailTest()
