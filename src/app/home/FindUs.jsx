// Address, hours and map on the home page.
import Link from 'next/link'
import { MAP_LINK } from '../_seo/site'

export default function FindUs() {
  const link = 'font-semibold text-[#0077C8] underline underline-offset-4 hover:no-underline'
  return (
    <section aria-labelledby="find-us" className="bg-[#F2F7FC] px-4 py-14 max-sm:py-8 lg:py-20">
      <div className="max-w-330 mx-auto grid lg:grid-cols-2 gap-10 max-sm:gap-5 lg:gap-16 items-center">
        <div>
          <h2 id="find-us" className="max-sm:text-[1.65rem] text-3xl md:text-5xl font-bold leading-tight text-[#00205B]">Find Us on Pal Road, Jodhpur</h2>
          <address className="mt-6 max-sm:mt-3 not-italic text-lg max-sm:text-base max-sm:leading-normal text-gray-700 leading-relaxed">
            15 Keshav Nagar, opposite Samrat Ashok Udhyan,<br />Pal Road, Jodhpur, Rajasthan
          </address>
          <p className="mt-4 max-sm:mt-2.5 text-gray-700">OPD: Monday to Saturday, 11 AM to 2 PM. Emergency: 24 hours, every day.</p>
          <p className="mt-4 max-sm:mt-2.5 text-gray-700">
            Call <a href="tel:+919216080071" className={link}>+91 92160-80071</a>, <a href="tel:+919694022500" className={link}>+91 96940-22500</a> or <a href="tel:+912912110000" className={link}>0291-2110000</a>
          </p>
          <p className="mt-4 max-sm:mt-2.5 text-gray-700">
            Coming from Pali, Barmer, Jaisalmer, Nagaur, Bikaner, Jalore or farther away? <Link href="/visiting-from-outside-jodhpur" className={link}>Plan your visit first</Link>.
          </p>
          <a href={MAP_LINK} target="_blank" rel="noopener" className="mt-7 max-sm:mt-4 inline-flex min-h-12 items-center rounded-full bg-[#0077C8] px-7 font-semibold text-white hover:bg-[#005FA3] transition-colors">Get directions</a>
        </div>
        <iframe
          title="Map of Bone & Joint Hospital, Pal Road, Jodhpur"
          src="https://www.google.com/maps?q=26.2501888,72.9789431&z=16&hl=en&output=embed"
          loading="lazy"
          className="h-80 max-sm:h-52 lg:h-[460px] w-full rounded-2xl border-0 bg-[#CFE4F5]"
        />
      </div>
    </section>
  )
}
