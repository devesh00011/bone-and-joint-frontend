import Image from "next/image";
import Link from "next/link";
import Doctors from "./home/DoctorsComp";
import Hero from "./home/Hero";
import BodyMap from "./home/BodyMap";
import Faqs from "./home/Faqs";
import FindUs from "./home/FindUs";
import OurServices from "./home/OurServices";
import KneeSteps from "./_seo/components/KneeSteps";
import VisitWalk from "./_seo/components/VisitWalk";
import { buildMetadata } from "./_seo/site";
import { getAbout } from "./_seo/liveData";
import { Section, LinkCards, CtaBand } from "./_seo/components/Blocks";
import { GUIDE_LINKS } from "./_seo/content/pages";
import { GALLERY_READY } from "./_seo/content/hospitalPhotos";
import { VISIT_STOPS } from "./_seo/content/visit";
import { JOURNEY } from "./_seo/content/journey";

export const revalidate = 600;

export const metadata = buildMetadata({
  title: "Orthopaedic Hospital in Jodhpur | Bone & Joint Hospital",
  description:
    "Orthopaedic hospital in Jodhpur for robotic joint replacement, spine surgery, ACL and arthroscopic surgery, and fractures. OPD Mon–Sat, 11 AM–2 PM. Emergency 24 hours.",
  path: "/",
  image: "/hospital-building-full.jpg",
  imageAlt: "Bone & Joint Hospital building, Jodhpur",
});

const heading = "scroll-mt-28 max-sm:text-[1.65rem] text-3xl md:text-5xl font-bold leading-tight";
const textLink = "inline-block py-2 font-semibold underline underline-offset-4 hover:no-underline";

export default async function Home() {
  const about = await getAbout();
  const intro = about?.description?.split(/\r?\n\s*\r?\n/).slice(0, 2) || ["Orthopaedic, spine and trauma care on Pal Road, Jodhpur."];
  return (
    <main className="home overflow-x-clip">
      <Hero />
      <BodyMap />

      <section aria-labelledby="robotic" className="bg-[#001640] text-white px-4 py-14 max-sm:py-8 lg:py-20">
        <div className="max-w-330 mx-auto">
          <h2 id="robotic" className={heading}>Inside a Robotic-Assisted Knee Replacement</h2>
          <p className="mt-4 mb-10 max-sm:mt-1.5 max-sm:mb-3 max-w-2xl text-lg max-sm:text-base text-[#D5E6F5]">Four stages, with the surgeon in control of each one.</p>
          <KneeSteps />
          <Link href="/robotic-surgery" className={`${textLink} mt-8 max-sm:mt-2 text-[#FFB81C]`}>What studies show and what to ask</Link>
        </div>
      </section>

      <OurServices />
      <Doctors />

      <section aria-labelledby="journey" className="bg-white px-4 py-14 max-sm:py-8 lg:py-20">
        <div className="max-w-330 mx-auto">
          <h2 id="journey" className={`${heading} text-[#00205B]`}>From First Visit to Recovery</h2>
          <ol className="journey-row mt-10 max-sm:mt-5">
            {JOURNEY.map((s, i) => (
              <li key={s.title}><span aria-hidden="true" className="journey-dot">{i + 1}</span><span className="block text-lg max-sm:text-base font-bold text-[#00205B]">{s.title}</span><span className="block max-sm:text-sm text-gray-600">{s.when}</span></li>
            ))}
          </ol>
          <Link href="/surgery-journey" className={`${textLink} mt-8 max-sm:mt-3 text-[#0077C8]`}>See what happens at each step</Link>
        </div>
      </section>

      <section aria-labelledby="hospital" className="bg-[#E6F1FA]">
        <div className="grid lg:grid-cols-2">
          <div className="relative min-h-72 max-sm:min-h-52 lg:min-h-[480px] overflow-hidden">
            <Image src="/our-hospital/reception-desk.jpg" alt="Reception desk at Bone & Joint Hospital, Jodhpur" fill sizes="(min-width:1024px) 50vw, 100vw" className="drift object-cover object-[30%_50%]" />
          </div>
          <div className="self-center px-5 max-sm:px-4 py-12 max-sm:py-6 lg:p-16 max-w-2xl">
            <h2 id="hospital" className={`${heading} text-[#00205B]`}>About the Hospital</h2>
            {intro.map((p) => <p key={p} className="mt-5 max-sm:mt-3 text-gray-700 leading-relaxed max-sm:leading-normal">{p}</p>)}
            <div className="mt-5 max-sm:mt-2 flex flex-wrap gap-x-8 text-[#005FA3]">
              <Link href="/about" className={textLink}>More about us</Link>
            </div>
          </div>
        </div>
      </section>

      {GALLERY_READY && (
        <section aria-labelledby="inside" className="bg-white px-4 py-14 max-sm:py-8 lg:py-20">
          <div className="max-w-330 mx-auto">
            <h2 id="inside" className={`${heading} text-[#00205B]`}>Walk Through Your First Visit</h2>
            <p className="mt-4 mb-8 max-sm:mt-1.5 max-sm:mb-5 max-w-2xl text-lg max-sm:text-base text-gray-600">Six stops, from the gate to the pharmacy.</p>
            <VisitWalk stops={VISIT_STOPS} />
            <Link href="/our-hospital" className={`${textLink} mt-6 max-sm:mt-2 text-[#0077C8]`}>See all hospital photos</Link>
          </div>
        </section>
      )}

      <Section id="guides" title="Patient Guides" subtitle="Plain answers to common questions about knee and spine problems.">
        <LinkCards more="Read guide →" links={GUIDE_LINKS.map((g) => ({ href: g.href, title: g.name, text: g.text }))} />
      </Section>
      <Faqs />
      <FindUs />
      <CtaBand title="Book Your Appointment" text="Consult an orthopaedic surgeon about bone, joint and spine problems. OPD: Monday to Saturday, 11:00 AM to 2:00 PM." />
    </main>
  );
}
