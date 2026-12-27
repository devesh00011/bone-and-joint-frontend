import { Poppins } from "next/font/google";
import "./globals.css";
import MainLayout from "./common/MainLayout";
import { ReduxProvider } from "./redux/provider";
import JsonLd from "./_seo/components/JsonLd";
import { SITE_URL, hospitalSchema, websiteSchema } from "./_seo/site";
import { getDoctors, getServices } from "./_seo/liveData";

const poppins = Poppins({
  variable: "--font-poppins",
  // Only the English letters load early. The Hindi ones load on pages that use them.
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Bone and Joint Hospital Jodhpur",
  description: "Bone & Joint Hospital is an orthopaedic hospital on Pal Road, Jodhpur.",
  icons: {
    icon: "/favicon.ico?v=2"
  }
};

export default async function RootLayout({ children }) {
  const [services, doctors] = await Promise.all([getServices(), getDoctors()]);
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} antialiased`}
      >
        <JsonLd data={[hospitalSchema, websiteSchema]} />
        <ReduxProvider
          services={(services || []).map(({ service_testimonials, ...rest }) => rest)}
          doctors={(doctors || []).map(({ email, phone_number, ...rest }) => rest)}
        >
          <MainLayout>
            {children}
          </MainLayout>
        </ReduxProvider>
      </body>
    </html>
  );
}
