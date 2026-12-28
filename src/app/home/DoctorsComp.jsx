'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useSelector } from 'react-redux'

export default function DoctorsComp() {
  const doctors = useSelector((store) => store.doctor).filter((d) => d.is_featured)
  return (
    <section aria-labelledby="doctors" className="bg-[#F2F7FC] px-4 py-14 max-sm:py-8 lg:py-20">
      <div className="max-w-330 mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="doctors" className="scroll-mt-28 max-sm:text-[1.65rem] text-3xl md:text-5xl font-bold text-[#00205B]">Our Doctors</h2>
          <Link href="/doctors" className="py-2 font-semibold text-[#0077C8] underline underline-offset-4 hover:no-underline">See all doctors</Link>
        </div>
        <ul className="mt-10 max-sm:mt-3 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8">
          {doctors.map((d) => (
            <li key={d.slug}>
              <Link href={`/doctors/${d.slug}`} className="group block">
                <span className="relative block aspect-4/5 max-sm:aspect-square overflow-hidden rounded-2xl bg-[#CFE4F5]">
                  <Image src={d.profile_image} alt={d.name} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover object-top motion-safe:transition-transform duration-500 group-hover:scale-105" />
                </span>
                <span className="mt-4 max-sm:mt-2 block text-lg max-sm:text-base font-bold leading-snug text-[#00205B] group-hover:text-[#0077C8]">{d.name}</span>
                <span className="mt-1 max-sm:mt-0 block max-sm:text-sm text-gray-600">{d.primary_specialization}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
