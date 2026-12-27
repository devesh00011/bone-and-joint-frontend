import Image from 'next/image'
import AppointmentButton from '../_seo/components/AppointmentButton'
import { MobileNumber } from '../WebSensitives/ContactSensitives'

const MAP = 'https://www.google.com/maps/search/?api=1&query=26.2501888%2C72.9789431'

export default function Hero() {
  return (
    <section className="hero bg-[#00205B] text-white">
      <div className="grid lg:grid-cols-2">
        <div className="hero-text px-5 py-12 lg:py-24 lg:pr-16">
          <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold leading-[1.1]">Robotic Joint Replacement &amp; Orthopaedic Care in Jodhpur</h1>
          <p className="mt-6 max-w-xl text-lg text-[#D5E6F5] leading-relaxed">Care for joints, spine, sports injuries and fractures, with an emergency team here day and night.</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <AppointmentButton variant="gold" />
            <a href={`tel:${MobileNumber}`} className="min-h-12 px-7 py-3 text-center rounded-full border border-white font-semibold hover:bg-white hover:text-[#00205B] transition-colors">Call the hospital</a>
          </div>
        </div>
        <div className="hero-photo relative min-h-80 md:min-h-[460px] lg:min-h-[620px] overflow-hidden">
          <Image src="/hospital-building.jpg" alt="Bone & Joint Hospital building, Jodhpur" fill priority sizes="(min-width:1024px) 50vw, 100vw" className="object-cover object-[75%_0%]" />
        </div>
      </div>
      <dl className="bg-[#FFB81C] text-[#00205B]">
        <div className="max-w-330 mx-auto grid sm:grid-cols-3 px-5 py-5 gap-4">
          <div><dt className="text-sm">OPD, Monday to Saturday</dt><dd className="text-xl font-bold">11 AM – 2 PM</dd></div>
          <div><dt className="text-sm">Emergency</dt><dd className="text-xl font-bold">24 hours, every day</dd></div>
          <div><dt className="text-sm">Pal Road, opposite Samrat Ashok Udhyan</dt><dd className="text-xl font-bold"><a href={MAP} target="_blank" rel="noopener" className="underline underline-offset-4 hover:no-underline">Get directions</a></dd></div>
        </div>
      </dl>
    </section>
  )
}
