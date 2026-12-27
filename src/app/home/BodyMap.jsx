'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { useSelector } from 'react-redux'
import { BODY_PARTS, INJURY_DOCTORS, SPINE } from '../_seo/content/bodyMap'

// Half of a simple X-ray style skeleton; the other half is the same drawing mirrored.
function Half() {
  return (
    <g>
      <path d="M146 128C126 126 108 134 92 142" strokeWidth="6" />
      <path d="M146 152c-26-6-42 6-44 26M146 168c-28-4-44 8-46 28M146 184c-28-2-44 10-46 28M146 200c-26 0-42 10-44 26M144 216c-20 2-34 8-38 22" strokeWidth="4.5" />
      <path d="M90 150 74 232" strokeWidth="11" /><path d="M71 244 55 318M80 244 61 318" strokeWidth="5" />
      <path d="M50 334l-8 26M54 336l-2 30M59 336l3 28M47 332l-13 16" strokeWidth="4" />
      <path d="M144 290c-10-12-34-14-42 2-6 14 4 26 14 30 10 6 20 14 28 14" strokeWidth="9" />
      <path d="M112 326 106 340 116 444" strokeWidth="13" /><path d="M108 450h20" strokeWidth="13" />
      <path d="M118 472 120 578" strokeWidth="11" /><path d="M108 476 111 578" strokeWidth="4" />
      <path d="M118 594 104 610M118 594l-6 18M120 594v18" strokeWidth="5" />
    </g>
  )
}

// Second question: a recent accident changes who to see and how soon.
function WhoToSee({ part }) {
  const [injury, setInjury] = useState(null)
  const all = useSelector((store) => store.doctor)
  const slugs = injury && !SPINE.includes(part.id) ? INJURY_DOCTORS : part.doctors
  const doctors = slugs.map((s) => all.find((d) => d.slug === s)).filter(Boolean)
  const choice = (on) => `min-h-11 rounded-full px-5 font-medium cursor-pointer transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#FFB81C] ${on ? 'bg-[#00205B] text-white' : 'bg-white text-[#00205B] hover:bg-[#CFE4F5]'}`
  return (
    <div className="mt-6 rounded-2xl bg-[#F2F7FC] p-5">
      <p className="text-lg font-bold text-[#00205B]">Which doctor should I see?</p>
      <div className="mt-3 flex flex-wrap items-center gap-2" role="group" aria-label="Did it start after a fall or accident?">
        <span className="mr-2 text-gray-700">Did it start after a fall or accident?</span>
        <button type="button" aria-pressed={injury === true} onClick={() => setInjury(true)} className={choice(injury === true)}>Yes</button>
        <button type="button" aria-pressed={injury === false} onClick={() => setInjury(false)} className={choice(injury === false)}>No</button>
      </div>
      {injury !== null && (
        <div className="part-info mt-4">
          {injury && <p className="mb-4 text-gray-700">If you cannot move it or put weight on it, or it looks out of shape, come to emergency now. It is open 24 hours. For a neck or back injury, do not move: call 112.</p>}
          {doctors.length > 0 ? (
            <ul className="flex flex-wrap gap-3">
              {doctors.map((d) => (
                <li key={d.slug}>
                  <Link href={`/doctors/${d.slug}`} className="flex items-center gap-3 rounded-full bg-white py-1.5 pl-1.5 pr-5 hover:bg-[#CFE4F5] transition-colors">
                    <span className="relative block h-12 w-12 overflow-hidden rounded-full bg-[#CFE4F5]">{d.profile_image && <Image src={d.profile_image} alt="" fill sizes="48px" className="object-cover object-top" />}</span>
                    <span><span className="block font-bold text-[#00205B]">{d.name}</span><span className="block text-sm text-gray-600">{d.primary_specialization}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : <p className="text-gray-700">Call <a href="tel:+919216080071" className="font-semibold text-[#0077C8] underline underline-offset-4">+91 92160-80071</a>. The reception will tell you which doctor to see.</p>}
        </div>
      )}
    </div>
  )
}

export default function BodyMap() {
  const [id, setId] = useState('knee')
  return (
    <section aria-labelledby="where-hurts" className="px-4 py-14 lg:py-20 bg-white">
      <div className="max-w-330 mx-auto grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-8 lg:gap-16 lg:gap-y-0 items-start lg:grid-rows-[auto_1fr]">
        <div className="lg:col-start-2 lg:row-start-1 lg:pt-8">
          <h2 id="where-hurts" className="scroll-mt-28 text-3xl md:text-5xl font-bold text-[#00205B] leading-tight">Where does it hurt?</h2>
          <p className="mt-4 text-lg text-gray-600">Choose a part of the body to see common causes and when to get it checked.</p>
        </div>
        <div className="lg:col-start-1 lg:row-start-1 lg:row-span-2 rounded-2xl bg-[#001640] px-4 py-6 flex justify-center">
          <svg viewBox="0 0 300 630" className="body-map h-[460px] lg:h-[620px] max-w-full" aria-hidden="true">
            <path className="skin" d="M150 14c-26 0-37 20-35 44 1 16 8 28 17 36v18c-14 10-40 12-54 24-12 12-14 36-18 60-6 40-20 84-24 124-6 14-14 28-10 44 6 14 30 14 36 2 6-14 6-30 6-44 8-32 20-66 24-100 4 26 4 46 0 72-8 50 0 100 8 150 0 48 4 92 6 132-4 14-20 24-18 34 8 8 36 8 44-2 4-60 14-120 14-178l4-74 4 74c0 58 10 118 14 178 8 10 36 10 44 2 2-10-14-20-18-34 2-40 6-84 6-132 8-50 16-100 8-150-4-26-4-46 0-72 4 34 16 68 24 100 0 14 0 30 6 44 6 12 30 12 36-2 4-16-4-30-10-44-4-40-18-84-24-124-4-24-6-48-18-60-14-12-40-14-54-24V94c9-8 16-20 17-36 2-24-9-44-35-44Z" />
            <g className="bones">
              <path d="M150 24c-20 0-28 16-26 33 1 10 6 14 10 18v9c0 7 6 11 16 11s16-4 16-11v-9c4-4 9-8 10-18 2-17-6-33-26-33Z" className="skull" />
              <path d="M150 102v204" strokeWidth="13" strokeDasharray="7 5.5" strokeLinecap="butt" />
              <path d="M150 128v66" strokeWidth="7" opacity=".7" />
              <Half /><g transform="matrix(-1 0 0 1 300 0)"><Half /></g>
            </g>
            {BODY_PARTS.flatMap((p) => p.dots.map(([x, y]) => (
              <g key={`${p.id}${x}`} onClick={() => setId(p.id)} className={`dot ${p.id === id ? 'on' : ''}`}>
                <circle cx={x} cy={y} r="24" fill="transparent" /><circle cx={x} cy={y} r="14" className="ring" /><circle cx={x} cy={y} r="7" className="core" />
              </g>
            )))}
          </svg>
        </div>

        <div className="lg:col-start-2 lg:row-start-2">
          <div className="lg:mt-6 flex flex-wrap gap-2">
            {BODY_PARTS.map((p) => (
              <button key={p.id} type="button" aria-pressed={p.id === id} aria-controls={`part-${p.id}`} onClick={() => setId(p.id)}
                className={`min-h-11 rounded-full px-5 font-medium cursor-pointer transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#FFB81C] ${p.id === id ? 'bg-[#00205B] text-white' : 'bg-[#E6F1FA] text-[#00205B] hover:bg-[#CFE4F5]'}`}>
                {p.name}
              </button>
            ))}
          </div>
          <div className="mt-8 lg:min-h-80" aria-live="polite">
            {BODY_PARTS.map((p) => (
              <div key={p.id} id={`part-${p.id}`} hidden={p.id !== id} className="part-info">
                <h3 className="text-2xl font-bold text-[#00205B]">{p.name} pain</h3>
                <div className="mt-4 grid sm:grid-cols-2 gap-6">
                  <div>
                    <p className="font-semibold text-[#0077C8]">Common causes</p>
                    <ul className="mt-2 space-y-1.5 text-gray-700">{p.causes.map((c) => <li key={c}>{c}</li>)}</ul>
                  </div>
                  <div>
                    <p className="font-semibold text-[#0077C8]">See a doctor if</p>
                    <p className="mt-2 text-gray-700 leading-relaxed">{p.see}</p>
                  </div>
                </div>
                {p.id === id && <WhoToSee part={p} />}
                <Link href={p.href} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-[#0077C8] px-6 font-semibold text-white hover:bg-[#005FA3] transition-colors">{p.link}</Link>
              </div>
            ))}
          </div>
          <p className="text-sm text-gray-500">General information, not a diagnosis. For a serious injury, call +91 92160-80071 or 112.</p>
        </div>
      </div>
    </section>
  )
}
