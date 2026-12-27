'use client'
// Larger text for the whole site. The choice is remembered on the visitor's own device.
import { useEffect, useSyncExternalStore } from 'react'

const KEY = 'bnj-large-text'
const listeners = new Set()
let memory = null // used when the browser blocks storage

const read = () => {
  if (memory !== null) return memory
  try { return localStorage.getItem(KEY) === '1' } catch { return false }
}
const subscribe = (fn) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
const save = (on) => {
  memory = on
  try { localStorage.setItem(KEY, on ? '1' : '0') } catch { /* kept for this visit only */ }
  listeners.forEach((fn) => fn())
}

export default function TextSize({ label, className = '' }) {
  const large = useSyncExternalStore(subscribe, read, () => false)
  useEffect(() => { document.documentElement.classList.toggle('large-text', large) }, [large])
  return (
    <button type="button" aria-pressed={large} aria-label="Larger text" title="Larger text" onClick={() => save(!large)} className={`cursor-pointer ${className}`}>
      <span aria-hidden="true" className="font-bold">{large ? 'A−' : 'A+'}</span>
      {label && <span>{large ? 'Normal text' : 'Larger text'}</span>}
    </button>
  )
}
