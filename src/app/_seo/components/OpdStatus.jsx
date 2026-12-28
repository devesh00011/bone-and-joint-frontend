'use client'
// "OPD is open now" sign. Uses Jodhpur time, whatever the visitor's own clock zone. OPD: Mon-Sat, 11 AM to 2 PM.
import { useSyncExternalStore } from 'react'

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export function opdStatus(now = new Date()) {
  const t = new Date(now.getTime() + 330 * 60000) // India is UTC+5:30 all year
  const day = t.getUTCDay()
  const hour = t.getUTCHours()
  if (day !== 0 && hour >= 11 && hour < 14) return 'open|Open now, until 2 PM'
  if (day !== 0 && hour < 11) return 'closed|Opens today at 11 AM'
  const next = day === 6 ? 1 : (day + 1) % 7
  return `closed|Opens ${day === 6 ? DAYS[next] : 'tomorrow'} at 11 AM`
}

const everyMinute = (update) => {
  const id = setInterval(update, 30000)
  return () => clearInterval(id)
}

export default function OpdStatus() {
  const status = useSyncExternalStore(everyMinute, () => opdStatus(), () => '')
  const [state, text] = status.split('|')
  return (
    <span className="block min-h-10 min-[360px]:min-h-5 text-[.8125rem] text-balance sm:flex sm:min-h-6 items-center gap-2 sm:text-sm font-semibold">
      {text && <><span aria-hidden="true" className={`opd-dot max-sm:mr-1.5 ${state}`} />{text}</>}
    </span>
  )
}
