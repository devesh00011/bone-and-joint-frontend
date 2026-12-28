'use client'
import { useEffect, useRef, useState } from 'react'
import { KNEE_STEPS } from '../content/robotic'

// A simplified front view of a knee. The step number switches each layer on or off in globals.css.
function KneeDrawing({ step }) {
  return (
    <svg viewBox="0 0 420 460" data-step={step} className="knee" role="img" aria-label={`Drawing of a knee, step ${step + 1}: ${KNEE_STEPS[step].title}`}>
      <defs>
        <linearGradient id="kn-bone" x1="0" x2="1"><stop offset="0" stopColor="#fff" /><stop offset="1" stopColor="#B9D3EA" /></linearGradient>
        <linearGradient id="kn-metal" x1="0" x2="1"><stop offset="0" stopColor="#F4F8FB" /><stop offset=".5" stopColor="#9FB4C7" /><stop offset="1" stopColor="#5F7A93" /></linearGradient>
      </defs>
      <path d="M92 0C88 90 62 150 66 226c3 70 34 130 36 234h216c2-104 33-164 36-234C358 150 332 90 328 0Z" fill="#0077C8" opacity=".28" />
      <path d="M306 250c13 2 17 16 12 30l-10 180h-22l4-172c-2-20 2-36 16-38Z" fill="url(#kn-bone)" opacity=".75" />
      <path d="M168 0h84c0 74 10 104 38 128 26 22 28 58 6 76-20 16-52 14-68-4-8-9-28-9-36 0-16 18-48 20-68 4-22-18-20-54 6-76 28-24 38-54 38-128Z" fill="url(#kn-bone)" />
      <path d="M122 246c30-10 60-8 82-2l6-10 6 10c22-6 52-8 82 2 12 10 6 34-12 48-26 22-36 60-36 166h-80c0-106-10-144-36-166-18-14-24-38-12-48Z" fill="url(#kn-bone)" />
      <g className="k-worn" fill="#E4572E">
        <path d="M130 200c14 12 40 13 56 2-14-9-42-10-56-2Z" /><path d="M126 246c20-7 46-7 66-3-16 9-48 11-66 3Z" />
      </g>
      <g className="k-plan" fill="none" stroke="#FFB81C" strokeWidth="2.5">
        <path d="M210 6v448" strokeDasharray="7 7" /><path d="M96 178h228M96 262h228" /><path d="M96 170v16M324 170v16M96 254v16M324 254v16" />
      </g>
      <g className="k-track" stroke="#FFB81C" strokeWidth="4" fill="#fff">
        <path d="M250 62 356 34M356 34l30-20M356 34l32 14M356 34l-4 32M250 380l106 26M356 406l30-20M356 406l32 14M356 406l-4 32" fill="none" />
        {[[386, 14], [388, 48], [352, 66], [386, 386], [388, 420], [352, 438]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="9" />)}
      </g>
      <g className="k-cut"><path d="M106 178h208v84H106Z" fill="#001640" opacity=".82" /><path d="M106 178h208v84H106Z" fill="none" stroke="#FFB81C" strokeWidth="3" strokeDasharray="9 6" /></g>
      <g className="k-implant">
        <path className="k-femur" d="M112 168h196c12 24 6 44-14 52-24 9-50 2-62-14-6-8-38-8-44 0-12 16-38 23-62 14-20-8-26-28-14-52Z" fill="url(#kn-metal)" />
        <path className="k-insert" d="M118 230c30 10 60 8 76 0h32c16 8 46 10 76 0v20H118Z" fill="#fff" />
        <path className="k-tibia" d="M112 250h196v14h-82l-8 62h-16l-8-62h-82Z" fill="url(#kn-metal)" />
      </g>
    </svg>
  )
}

// Side view. The lower leg bends and straightens at the last step.
function BendCheck() {
  return (
    <svg viewBox="0 0 210 170" className="k-bend" aria-hidden="true">
      <path d="M6 34 70 36c6-6 13-9 20-9 12 0 20 9 20 20s-8 20-20 20c-8 0-14-4-20-9L6 60Z" fill="url(#kn-bone)" />
      <path d="M84 27c16-2 27 8 27 20s-10 21-24 20" fill="none" stroke="#7F97AD" strokeWidth="7" strokeLinecap="round" />
      <g className="k-shin">
        <path d="M122 30 138 34 202 38V58L138 62 122 66Z" fill="url(#kn-bone)" />
        <path d="M118 29V67" stroke="#7F97AD" strokeWidth="7" strokeLinecap="round" />
      </g>
    </svg>
  )
}

// Laptops: the drawing stays in view while the steps scroll past it. Phones and tablets: swipe the steps sideways under the drawing.
export default function KneeSteps() {
  const [step, setStep] = useState(0)
  const list = useRef(null)

  useEffect(() => {
    // The step crossing the middle is the current one: middle of the screen on laptops, middle of the swipe row on phones.
    const wide = matchMedia('(min-width: 1024px)').matches
    const seen = new IntersectionObserver((entries) => {
      const hit = entries.find((e) => e.isIntersecting)
      if (hit) setStep(Number(hit.target.dataset.step))
    }, wide ? { rootMargin: '-50% 0px -50% 0px' } : { root: list.current, rootMargin: '0px -50% 0px -50%' })
    list.current.querySelectorAll('li').forEach((li) => seen.observe(li))
    return () => seen.disconnect()
  }, [])

  const go = (i) => {
    const b = list.current.children[i].getBoundingClientRect()
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
    if (matchMedia('(min-width: 1024px)').matches) scrollBy({ top: b.top + b.height / 2 - innerHeight / 2, behavior })
    else list.current.scrollBy({ left: b.left + b.width / 2 - innerWidth / 2, behavior })
  }

  return (
    <div className="lg:grid lg:grid-cols-2 lg:gap-16">
      <div className="knee-stage">
        <KneeDrawing step={step} />
        {step === 3 && <BendCheck />}
      </div>
      <div>
        <ol ref={list} className="knee-list">
          {KNEE_STEPS.map((s, i) => (
            <li key={s.title} data-step={i} className="knee-step">
              <button
                type="button"
                aria-current={i === step ? 'step' : undefined}
                onClick={() => go(i)}
                className={`w-full max-lg:h-full max-lg:flex max-lg:flex-col text-left rounded-xl px-5 py-5 max-sm:p-4 cursor-pointer transition-colors duration-300 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#FFB81C] ${i === step ? 'bg-white text-gray-700' : 'text-[#D5E6F5] max-lg:bg-white/10 hover:bg-white/10'}`}
              >
                <span className={`block text-xl max-sm:text-lg lg:text-2xl font-bold ${i === step ? 'text-[#00205B]' : 'text-white'}`}>{i + 1}. {s.title}</span>
                <span className="mt-1 block leading-relaxed max-sm:leading-normal lg:text-lg">{s.text}</span>
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-5 max-sm:mt-3 px-5 max-sm:px-0 text-sm text-[#D5E6F5]">Simplified drawing, not to scale. The surgeon stays in control throughout, and exact steps differ between systems.</p>
      </div>
    </div>
  )
}
