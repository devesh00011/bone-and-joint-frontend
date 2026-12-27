import Doctors from "./home/DoctorsComp";
import Hero from "./home/Hero";
import AboutUs from "./home/AboutUs";
import WhyChooseUs from "./home/WhyChooseUs";
import Faqs from "./home/Faqs";
import BookAppointmentCTA from "./home/BookAppointmentCTA";
import OurServices from "./home/OurServices";
import { buildMetadata } from "./_seo/site";
import { getAbout } from "./_seo/liveData";
import { Section, LinkCards } from "./_seo/components/Blocks";
import { FIXED_PAGES, GUIDE_LINKS } from "./_seo/content/pages";

export const revalidate = 600;

export const metadata = buildMetadata({
  title: "Orthopaedic Hospital in Jodhpur | Bone & Joint Hospital",
  description:
    "Orthopaedic hospital on Pal Road, Jodhpur: robotic knee and hip replacement, spine surgery, arthroscopy and fracture care. OPD Mon–Sat, 11 AM–2 PM; emergency 24/7.",
  path: "/",
  image: "/hospital-building.jpg",
  imageAlt: "Bone & Joint Hospital building, Jodhpur",
});

export default async function Home() {
  const about = await getAbout();
  return (
    <div className="overflow-x-hidden">
      <Hero />
      <AboutUs initialData={about} />
      <Doctors />
      <OurServices />
      <Section id="joint-replacement" title="Knee and Hip Replacement">
        <LinkCards links={FIXED_PAGES.map((p) => ({ href: `/treatments/${p.slug}`, title: p.name, text: p.text }))} />
      </Section>
      <BookAppointmentCTA />
      <WhyChooseUs />
      <Section id="guides" title="Patient Guides" subtitle="Plain answers to common questions about knee and spine problems.">
        <LinkCards more="Read guide →" links={GUIDE_LINKS.map((g) => ({ href: g.href, title: g.name, text: g.text }))} />
      </Section>
      <Faqs />
    </div>
  );
}
