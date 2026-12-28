import Image from 'next/image'
import AppointmentButton from '../_seo/components/AppointmentButton'
import OpdStatus from '../_seo/components/OpdStatus'
import { MAP_LINK } from '../_seo/site'
import { MobileNumber } from '../WebSensitives/ContactSensitives'

// Text on the left, photo in a rounded glass box on the right, three facts under the buttons.
function Fact({ label, children, extra }) {
  return (
    <div className="flex flex-col xl:shrink-0 xl:last:shrink">
      <dt className="order-2 mt-0.5 text-sm text-white/80">{label}</dt>
      <dd className="order-1 text-xl xl:text-2xl font-bold sm:whitespace-nowrap lg:whitespace-normal xl:whitespace-nowrap">{children}</dd>
      {extra && <dd className="order-3 mt-1">{extra}</dd>}
    </div>
  )
}

export default function Hero() {
  return (
    <section className="bg-linear-to-br from-[#00205B] via-[#003468] to-[#00487A] text-white overflow-hidden">
      <div className="max-w-332 mx-auto px-6 py-12 lg:min-h-[90vh] grid lg:grid-cols-[minmax(0,1fr)_420px] xl:grid-cols-[minmax(0,1fr)_500px] gap-12 items-center">
        <div className="hero-text">
          <h1 className="max-w-[640px] text-3xl sm:text-4xl xl:text-5xl font-extrabold leading-tight xl:leading-tight drop-shadow-lg">Orthopaedic Hospital in Jodhpur with Robotic Joint Replacement</h1>
          <p className="mt-6 max-w-xl text-lg text-white/90">Bone &amp; Joint Hospital treats knee, hip, spine and sports injuries and fractures, with an emergency team here day and night.</p>
          {/* Phones already have Book and Call at the bottom of the screen */}
          <div className="hidden md:flex mt-10 gap-4">
            <AppointmentButton variant="hero" />
            <a href={`tel:${MobileNumber}`} className="px-8 py-4 text-center rounded-full border-2 border-white font-semibold hover:bg-white hover:text-[#00205B] transition-colors">Call the hospital</a>
          </div>
          <dl className="mt-10 md:mt-14 grid sm:grid-cols-3 xl:flex gap-6 sm:gap-8">
            <Fact label="OPD, Monday to Saturday" extra={<OpdStatus />}>11 AM – 2 PM</Fact>
            <Fact label="Emergency">24 hours, every day</Fact>
            <Fact label="Pal Road, opposite Samrat Ashok Udhyan"><a href={MAP_LINK} target="_blank" rel="noopener" className="underline decoration-2 underline-offset-4 hover:no-underline">Get directions</a></Fact>
          </dl>
        </div>
        <div className="w-full max-w-[500px] mx-auto aspect-[10/11] rounded-3xl border border-white/30 bg-white/10 p-3 lg:p-4 shadow-2xl">
          <div className="hero-photo relative h-full overflow-hidden rounded-2xl">
            <Image src="/hospital-building-wide.jpg" alt="Bone & Joint Hospital building, Jodhpur" fill priority sizes="(min-width:1280px) 500px, (min-width:1024px) 420px, 100vw" className="object-cover object-right" />
          </div>
        </div>
      </div>
    </section>
  )
}
