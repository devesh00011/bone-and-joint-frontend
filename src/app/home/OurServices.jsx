'use client'
import Link from 'next/link'
import { useSelector } from 'react-redux'
import { FIXED_PAGES } from '../_seo/content/pages'

export default function OurServices() {
  const services = useSelector((store) => store.service)
  const row = 'group flex min-h-16 max-sm:h-full max-sm:min-h-13 items-center justify-between gap-4 border-b border-[#CFE4F5] max-sm:rounded-xl max-sm:border-0 max-sm:bg-[#E6F1FA] py-4 max-sm:px-3 max-sm:py-2 text-lg max-sm:text-[.9rem] max-sm:leading-snug md:text-xl font-semibold text-[#00205B] hover:text-[#0077C8]'
  const arrow = <span aria-hidden="true" className="max-sm:hidden text-[#0077C8] motion-safe:transition-transform group-hover:translate-x-1">→</span>
  return (
    <section aria-labelledby="treatments" className="bg-white px-4 py-14 max-sm:py-8 lg:py-20">
      <div className="max-w-330 mx-auto">
        <h2 id="treatments" className="scroll-mt-28 max-sm:text-[1.65rem] text-3xl md:text-5xl font-bold text-[#00205B]">Our Treatments</h2>
        <ul className="mt-8 max-sm:mt-4 grid max-sm:grid-cols-2 max-sm:gap-2 md:grid-cols-2 md:gap-x-16">
          {FIXED_PAGES.map((p) => <li key={p.slug}><Link href={`/treatments/${p.slug}`} className={row}>{p.name}{arrow}</Link></li>)}
          {services.map((s) => <li key={s.service_slug}><Link href={`/treatments/${s.service_slug}`} className={row}>{s.service_name}{arrow}</Link></li>)}
        </ul>
      </div>
    </section>
  )
}
