/* Same EmailJS setup as the birthday site: same keys, same two templates.
   START: the first time she opens the link.
   FINAL: the moment she lights the fifth point, with her total. If FINAL fails, START is used.
   It is sent again if her total changes, or if she taps "Start again" and finishes again.
   ?preview=1    sends nothing
   ?emailtest=1  sends one test of each and shows on screen what EmailJS answered */
import emailjs from '@emailjs/browser'
import { h, wait } from './dom'
import { breakdown, peso, totalEarned } from './eggs'

const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_START = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_START
const TEMPLATE_FINAL = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_FINAL
const OPENED = 'herparol_openEmailSent', TOTAL = 'herparol_totalEmailSent'

const has = (q: string) => new URLSearchParams(location.search).has(q)
const off = () => has('preview') || has('emailtest') || !PUBLIC_KEY || !SERVICE_ID
const now = () => new Date().toLocaleString('en-PH', { timeZone: 'Asia/Manila', dateStyle: 'full', timeStyle: 'short' }) + ' (Manila)'
const read = (k: string) => { try { return localStorage.getItem(k) } catch { return null } }
const write = (k: string, v: string) => { try { localStorage.setItem(k, v) } catch { /* ignore */ } }

type Vars = Record<string, string>

// EmailJS accepts one email per second, so they go out one at a time with a gap.
let queue: Promise<unknown> = Promise.resolve()
function send(template: string, vars: Vars) {
  const job = queue.then(() => emailjs.send(SERVICE_ID, template,
    { name: 'Her Parol', sessionId: 'her-parol', startedAt: now(), ...vars }, { publicKey: PUBLIC_KEY }))
  queue = job.catch(() => { /* handled by the caller */ }).then(() => wait(1300))
  return job
}

/** Tries each template in turn, twice over. Never interrupts her: failures stay silent. */
async function deliver(templates: (string | undefined)[], vars: Vars) {
  const list = [...new Set(templates.filter((t): t is string => !!t))]
  for (const t of [...list, ...list]) {
    try { await send(t, vars); return true } catch (e) { console.warn('EmailJS', e) }
  }
  return false
}

export async function sendOpenEmailOnce() {
  if (off() || read(OPENED) === 'true') return
  if (await deliver([TEMPLATE_START], { subject: 'She opened Her Parol', message: 'She just opened the link.', total: '', earnings: '' })) write(OPENED, 'true')
}

const finalVars = (total: string): Vars => {
  const list = breakdown() || 'Nothing found yet'
  return {
    subject: `She finished Her Parol and earned ${total}`,
    message: `Total earned: ${total}\n\n${list}`,
    total, earnings: list.replace(/\n/g, ', '), finishedAt: now(),
  }
}

let sending = ''
export async function sendTotalEmail() {
  const total = peso(totalEarned())
  if (off() || sending === total || read(TOTAL) === total) return
  sending = total
  if (await deliver([TEMPLATE_FINAL, TEMPLATE_START], finalVars(total))) write(TOTAL, total)
  else sending = ''
}
/** After "Start again", finishing sends the email again. */
export function forgetTotalEmail() { sending = ''; write(TOTAL, '') }

export async function emailTest() {
  if (!has('emailtest')) return
  const box = h('<pre class="email-test"></pre>')
  document.body.append(box)
  const say = (s: string) => { box.textContent += s + '\n' }
  say('EMAIL TEST\n')
  const set = { PUBLIC_KEY, SERVICE_ID, TEMPLATE_ID_START: TEMPLATE_START, TEMPLATE_ID_FINAL: TEMPLATE_FINAL }
  for (const [k, v] of Object.entries(set)) say(`${k}: ${v ? 'set' : 'MISSING in Vercel'}`)
  say('')
  if (!PUBLIC_KEY || !SERVICE_ID) return say('Add the missing values, then redeploy.')
  const jobs: [string, string | undefined, Vars][] = [
    ['START', TEMPLATE_START, { subject: 'TEST: She opened Her Parol', message: 'This is a test.', total: '', earnings: '' }],
    ['FINAL', TEMPLATE_FINAL, { ...finalVars('P450.00'), subject: 'TEST: She finished Her Parol and earned P450.00' }],
  ]
  for (const [name, id, vars] of jobs) {
    if (!id) { say(`${name}: not sent, no template ID`); continue }
    try { await send(id, vars); say(`${name}: accepted by EmailJS`) } catch (e) {
      const x = e as { status?: number; text?: string }
      say(`${name}: FAILED ${x.status ?? ''} ${x.text ?? String(e)}`)
    }
  }
  say('\nDone. Check your inbox and spam.')
}
