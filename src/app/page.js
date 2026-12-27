import Doctors from "./home/DoctorsComp";
import Hero from "./home/Hero";
import AboutUs from "./home/AboutUs";
import WhyChooseUs from "./home/WhyChooseUs";
import Faqs from "./home/Faqs";
import BookAppointmentCTA from "./home/BookAppointmentCTA";
import OurServices from "./home/OurServices";
import { buildMetadata } from "./_seo/site";
import { getAbout } from "./_seo/liveData";

export const revalidate = 600;

export const metadata = buildMetadata({
  title: "Bone & Joint Hospital, Jodhpur | Orthopaedic Hospital",
  description:
    "Orthopaedic hospital on Pal Road, Jodhpur, for joint replacement, spine surgery, arthroscopy, fractures and 24-hour emergency care.",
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
      <BookAppointmentCTA />
      <WhyChooseUs />
      <Faqs />
    </div>
  );
}
