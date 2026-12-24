/* Same EmailJS setup as the birthday site: same keys, same two templates.
   START: when she first opens the link. FINAL: when she reaches the ending, with her total.
   If FINAL is missing or fails, the ending email uses START instead.
   If she goes back and finds more, you get one new email with the new total.
   Add ?preview=1 to the link when testing and nothing is sent. */
import emailjs from '@emailjs/browser'
import { breakdown, peso, totalEarned } from './eggs'

const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_START = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_START
const TEMPLATE_FINAL = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_FINAL || TEMPLATE_START
const OPENED = 'herparol_openEmailSent', TOTAL = 'herparol_totalEmailSent'

const off = () => new URLSearchParams(location.search).has('preview') || !PUBLIC_KEY || !SERVICE_ID || !TEMPLATE_START
const now = () => new Date().toLocaleString('en-PH', { timeZone: 'Asia/Manila', dateStyle: 'full', timeStyle: 'short' }) + ' (Manila)'
const send = (template: string, vars: Record<string, string>) =>
  emailjs.send(SERVICE_ID, template, { name: 'Her Parol', sessionId: 'her-parol', startedAt: now(), ...vars }, { publicKey: PUBLIC_KEY })

// Neither email may ever interrupt her: failures are silent and retried on the next visit.
export async function sendOpenEmailOnce() {
  try {
    if (off() || localStorage.getItem(OPENED) === 'true') return
    await send(TEMPLATE_START, { subject: 'She opened Her Parol', message: 'She just opened the link.', total: '', earnings: '' })
    localStorage.setItem(OPENED, 'true')
  } catch { /* ignore */ }
}

let sending = ''
export async function sendTotalEmail() {
  const total = peso(totalEarned())
  try {
    if (off() || sending === total || localStorage.getItem(TOTAL) === total) return
    sending = total
    const list = breakdown() || 'Nothing found yet'
    const vars = {
      subject: `She finished Her Parol and earned ${total}`,
      message: `Total earned: ${total}\n\n${list}`,
      total,
      earnings: list.replace(/\n/g, ', '),
      finishedAt: now(),
    }
    try {
      await send(TEMPLATE_FINAL, vars)
    } catch (err) {
      if (TEMPLATE_FINAL === TEMPLATE_START) throw err
      await send(TEMPLATE_START, vars)
    }
    localStorage.setItem(TOTAL, total)
  } catch { sending = '' }
}
