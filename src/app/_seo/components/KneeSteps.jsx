'use client'
import { useState } from 'react'
import { KNEE_STEPS } from '../content/robotic'

// A simplified front view of a knee. The step number switches each layer on or off in globals.css.
function KneeDrawing({ step }) {
  return (
    <svg viewBox="0 0 420 460" data-step={step} className="knee w-full max-h-[560px]" role="img" aria-label={`Drawing of a knee, step ${step + 1}: ${KNEE_STEPS[step].title}`}>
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

export default function KneeSteps() {
  const [step, setStep] = useState(0)
  return (
    <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
      <KneeDrawing step={step} />
      <div>
        <ol className="space-y-2">
          {KNEE_STEPS.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                aria-pressed={i === step}
                onClick={() => setStep(i)}
                className={`w-full text-left rounded-xl px-5 py-4 cursor-pointer transition-colors duration-300 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#FFB81C] ${i === step ? 'bg-white text-gray-700' : 'text-[#D5E6F5] hover:bg-white/10'}`}
              >
                <span className={`block text-xl font-bold ${i === step ? 'text-[#00205B]' : 'text-white'}`}>{i + 1}. {s.title}</span>
                <span className="mt-1 block leading-relaxed">{s.text}</span>
              </button>
            </li>
          ))}
        </ol>
        <p className="mt-5 px-5 text-sm text-[#D5E6F5]">Simplified drawing, not to scale. The surgeon stays in control throughout, and exact steps differ between systems.</p>
      </div>
    </div>
  )
}
