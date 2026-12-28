'use client'
// One-page checklist. The sheet is hidden on screen; when printing, it is the only thing on the paper.
import { BRING, REPORTS, QUESTIONS } from '../content/visit'

const Part = ({ title, items }) => (
  <><h2>{title}</h2><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></>
)

export default function PrintChecklist() {
  return (
    <>
      <button type="button" onClick={() => window.print()} className="mt-8 min-h-12 rounded-full bg-[#0077C8] px-7 font-semibold text-white cursor-pointer hover:bg-[#005FA3] transition-colors focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#FFB81C]">Print or save this checklist</button>
      <div className="print-sheet" aria-hidden="true">
        <p className="print-title">My visit to Bone &amp; Joint Hospital, Jodhpur</p>
        <p>OPD: Monday to Saturday, 11 AM to 2 PM. Phone: +91 92160-80071, 0291-2110000.<br />Pal Road, opposite Samrat Ashok Udhyan.</p>
        <p>Date: ____________________ &nbsp; Doctor: ______________________________</p>
        <Part title="Bring" items={BRING} />
        <Part title="Reports, if you have them" items={REPORTS} />
        <Part title="Questions for the doctor" items={QUESTIONS} />
      </div>
    </>
  )
}
