'use client'
// A walk through a first visit. Swipe or use the arrows; the figure moves along the line as you go.
import { useRef } from 'react'
import Image from 'next/image'

export default function VisitWalk({ stops }) {
  const box = useRef(null)
  const list = useRef(null)
  const onScroll = () => {
    const el = list.current
    box.current.style.setProperty('--p', el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth))
  }
  const move = (dir) => {
    const el = list.current
    el.scrollBy({ left: dir * (el.firstElementChild.offsetWidth + 20), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }
  const arrow = 'grid h-12 w-12 place-items-center rounded-full bg-[#00205B] text-xl text-white cursor-pointer hover:bg-[#0077C8] transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#FFB81C]'
  return (
    <div ref={box} className="walk">
      <div className="flex items-center gap-4">
        <div className="walk-rail" aria-hidden="true">
          <span className="walk-done" />
          <svg className="walk-person" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#FFB81C" /><g fill="none" stroke="#00205B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16.5 19 24l5 3 1 6M19 24l-3 4-3 4M14 22l2-4 5-1.5 3 4 3.5 1" /></g><circle cx="22.5" cy="10.5" r="3.2" fill="#00205B" /></svg>
        </div>
        <button type="button" aria-label="Previous step" onClick={() => move(-1)} className={arrow}>←</button>
        <button type="button" aria-label="Next step" onClick={() => move(1)} className={arrow}>→</button>
      </div>
      <ol ref={list} onScroll={onScroll} tabIndex={0} aria-label="Steps of a first visit" className="walk-list">
        {stops.map((s, i) => (
          <li key={s.title}>
            <span className="relative block aspect-4/3 max-sm:aspect-3/2 overflow-hidden rounded-2xl bg-[#CFE4F5]"><Image src={s.src} alt={s.alt} fill sizes="(min-width:640px) 380px, 80vw" style={{ objectPosition: s.pos }} className="object-cover" /></span>
            <span className="mt-4 max-sm:mt-3 block text-xl max-sm:text-lg font-bold text-[#00205B]">{i + 1}. {s.title}</span>
            <span className="mt-1 block text-gray-700 leading-relaxed max-sm:leading-normal">{s.text}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}
