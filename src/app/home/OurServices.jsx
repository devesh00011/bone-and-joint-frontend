'use client'
import Link from 'next/link'
import { useSelector } from 'react-redux'
import { FIXED_PAGES } from '../_seo/content/pages'

export default function OurServices() {
  const services = useSelector((store) => store.service)
  const row = 'group flex min-h-16 items-center justify-between gap-4 border-b border-[#CFE4F5] py-4 text-lg md:text-xl font-semibold text-[#00205B] hover:text-[#0077C8]'
  const arrow = <span aria-hidden="true" className="text-[#0077C8] motion-safe:transition-transform group-hover:translate-x-1">→</span>
  return (
    <section aria-labelledby="treatments" className="bg-white px-4 py-14 lg:py-20">
      <div className="max-w-330 mx-auto">
        <h2 id="treatments" className="scroll-mt-28 text-3xl md:text-5xl font-bold text-[#00205B]">Our Treatments</h2>
        <ul className="mt-8 grid md:grid-cols-2 md:gap-x-16">
          {FIXED_PAGES.map((p) => <li key={p.slug}><Link href={`/treatments/${p.slug}`} className={row}>{p.name}{arrow}</Link></li>)}
          {services.map((s) => <li key={s.service_slug}><Link href={`/treatments/${s.service_slug}`} className={row}>{s.service_name}{arrow}</Link></li>)}
        </ul>
      </div>
    </section>
  )
}
