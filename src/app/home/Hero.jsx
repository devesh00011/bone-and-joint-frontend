import Image from 'next/image'
import { FaBone, FaCrutch, FaXRay } from 'react-icons/fa6'
import { GiKneeCap, GiPelvisBone, GiSkeletalHand } from 'react-icons/gi'
import AppointmentButton from '../_seo/components/AppointmentButton'
import OpdStatus from '../_seo/components/OpdStatus'
import { MAP_LINK } from '../_seo/site'
import { MobileNumber } from '../WebSensitives/ContactSensitives'

const TITLE = ['Orthopaedic Hospital', 'in Jodhpur with', 'Robotic Joint Replacement']

function Spine(props) {
  return (
    <svg viewBox="0 0 28 50" fill="currentColor" {...props}>
      {[0, 10, 20, 30, 40].map((y) => (
        <path key={y} transform={`translate(0 ${y})`} d="M9.5 1h9a1.5 1.5 0 0 1 1.5 1.5l6.2-.9a1.3 1.3 0 0 1 .6 2.5L20 6v1.5A1.5 1.5 0 0 1 18.5 9h-9A1.5 1.5 0 0 1 8 7.5V6L1.2 4.1a1.3 1.3 0 0 1 .6-2.5l6.2.9A1.5 1.5 0 0 1 9.5 1z" />
      ))}
    </svg>
  )
}

// Faint icons that float at the two sides of the text. Decoration only.
const ICONS = [
  [FaBone, 'left-2 top-1 text-2xl sm:left-6 sm:top-5 sm:text-3xl lg:hidden xl:block xl:left-[2%] xl:top-[9%] xl:text-5xl'],
  [GiKneeCap, 'right-2 top-1 text-3xl sm:right-6 sm:top-6 sm:text-4xl lg:left-[46%] lg:right-auto lg:top-[5%] xl:top-[10%] lg:text-6xl'],
  [Spine, 'left-2 top-8 h-10 sm:left-5 sm:top-[42%] sm:h-14 lg:hidden xl:block xl:left-[1%] xl:top-[45%] xl:h-20'],
  [GiPelvisBone, 'right-2 top-10 text-3xl sm:right-5 sm:top-[44%] sm:text-4xl lg:left-[49%] lg:right-auto lg:top-[57%] lg:text-6xl'],
  [FaXRay, 'left-2 bottom-2 text-2xl sm:left-6 sm:bottom-4 sm:text-3xl lg:hidden xl:block xl:left-[3%] xl:bottom-[5%] xl:text-5xl'],
  [GiSkeletalHand, 'right-2 bottom-2 text-2xl sm:right-6 sm:bottom-4 sm:text-3xl lg:left-[38%] lg:right-auto lg:bottom-[4%] lg:text-5xl'],
  [FaCrutch, 'hidden lg:block lg:left-[24%] lg:top-[7%] lg:text-4xl'],
]

function Fact({ label, children, extra, className = '' }) {
  return (
    <div className={`flex flex-col items-center py-2.5 sm:px-3 sm:py-0 lg:items-start lg:px-0 xl:shrink-0 xl:last:shrink ${className}`}>
      <dt className="order-2 text-[.8125rem] sm:mt-0.5 sm:text-sm text-white/80">{label}</dt>
      <dd className="order-1 text-[clamp(.95rem,4.2vw,1.0625rem)] sm:text-xl xl:text-2xl font-bold whitespace-nowrap max-[359px]:whitespace-normal lg:whitespace-normal xl:whitespace-nowrap">{children}</dd>
      {extra && <dd className="order-3 sm:mt-1">{extra}</dd>}
    </div>
  )
}

// Phones and tablets: centred text, the whole photo and the three facts fill the first screen (136px = menu bar + Book/Call bar).
// The photo takes the space that is left, and is never so wide that the top of the building is cut.
// Laptops: text and facts on the left, photo in a rounded glass box on the right.
export default function Hero() {
  return (
    <section className="relative bg-linear-to-br from-[#00205B] via-[#003468] to-[#00487A] text-white overflow-hidden">
      <div className="max-w-332 mx-auto px-6 max-sm:px-5 sm:pb-6 lg:py-12 lg:min-h-[90vh] grid lg:grid-cols-[minmax(0,1fr)_420px] xl:grid-cols-[minmax(0,1fr)_500px] lg:gap-x-12 lg:content-center">
        <div className="flex min-h-[calc(100svh-136px)] flex-col justify-center pb-3 lg:contents">
        <div className="relative py-5 [@media(max-height:680px)]:py-2.5 sm:py-10 text-center lg:static lg:self-end lg:py-0 lg:text-left">
          <div aria-hidden="true" className="pointer-events-none absolute -inset-x-6 inset-y-0 lg:inset-0">
            <div className="hero-glow absolute inset-x-0 -inset-y-6 lg:inset-y-[8%] lg:right-[42%] lg:-left-[4%]" />
            {ICONS.map(([Icon, place], i) => (
              <span key={i} className={`hero-icon absolute text-[#BFE3FF] opacity-[.16] ${place}`} style={{ '--i': i }}><Icon className={Icon === Spine ? 'h-full w-auto' : undefined} /></span>
            ))}
          </div>
          <div className="hero-text relative">
            <h1 className="mx-auto max-w-[640px] hero-title sm:text-4xl lg:text-[2.1rem] xl:text-5xl font-extrabold leading-tight xl:leading-tight text-balance drop-shadow-lg lg:mx-0 lg:max-w-none lg:text-wrap">
              {TITLE.map((line, n) => (
                <span key={line} className="block">
                  {line.split(' ').map((word, i) => <span key={word}><span className="hero-word" style={{ '--i': n * 2 + i }}>{word}</span>{' '}</span>)}
                </span>
              ))}
            </h1>
            <p className="mx-auto mt-3 sm:mt-6 max-w-xl xl:max-w-[640px] text-[.95rem] leading-normal sm:text-lg text-white/90 text-balance lg:text-wrap lg:mx-0"><strong className="text-[1.15em] font-bold text-[#FFB81C]">Bone &amp; Joint Hospital</strong> treats knee, hip, spine and sports injuries and fractures, with an emergency team here day and night.</p>
            {/* Phones already have Book and Call at the bottom of the screen */}
            <div className="hidden md:flex mt-10 gap-4 justify-center lg:justify-start">
              <AppointmentButton variant="hero" />
              <a href={`tel:${MobileNumber}`} className="px-8 py-4 text-center rounded-full border-2 border-white font-semibold hover:bg-white hover:text-[#00205B] transition-colors">Call the hospital</a>
            </div>
          </div>
        </div>
        <div className="relative grid w-full min-h-37 max-h-[min(92vw,550px)] flex-1 place-items-center [container-type:size] lg:[container-type:normal] lg:max-h-none lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center">
          <div className="relative w-[min(100cqw,126cqh)] h-[min(100cqh,110cqw)] max-w-[500px] rounded-3xl border border-white/30 bg-white/10 shadow-2xl lg:w-full lg:h-auto lg:aspect-[10/11]">
            <div className="hero-photo absolute inset-2 sm:inset-3 lg:inset-4 overflow-hidden rounded-2xl">
              <Image src="/hospital-building-wide.jpg" alt="Bone & Joint Hospital building, Jodhpur" fill priority sizes="(min-width:1280px) 500px, (min-width:1024px) 420px, 100vw" className="object-cover object-[right_bottom] lg:object-right" />
            </div>
          </div>
        </div>
        <dl className="relative mt-2 sm:mt-8 lg:mt-14 grid grid-cols-2 min-[360px]:grid-cols-[1.2fr_1fr] min-[390px]:grid-cols-[1.12fr_1fr] max-[389px]:-mx-2 sm:grid-cols-3 xl:flex divide-white/15 sm:divide-x lg:divide-x-0 lg:gap-8 text-center lg:self-start lg:text-left">
          <Fact label="OPD, Monday to Saturday" extra={<OpdStatus />}>11 AM – 2 PM</Fact>
          <Fact label="Emergency" className="max-sm:border-l border-white/15">24 hours, every day</Fact>
          <Fact label="Pal Road, opposite Samrat Ashok Udhyan" className="max-sm:col-span-2 max-sm:border-t border-white/15 max-sm:pb-0"><a href={MAP_LINK} target="_blank" rel="noopener" className="underline decoration-2 underline-offset-4 hover:no-underline">Get directions</a></Fact>
        </dl>
        </div>
      </div>
    </section>
  )
}
