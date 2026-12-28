// Shared constants + metadata helper for the Phase 1 SEO pages.
// The "_seo" folder is private (underscore prefix), so Next.js never turns it into a route.

export const SITE_URL = "https://www.boneandjointhospital.co.in";
export const SITE_NAME = "Bone & Joint Hospital and Research Centre";

// Verified facts, copied from the existing Footer.jsx (not invented).
export const HOSPITAL_ADDRESS =
  "15 Keshav Nagar, Opposite Samrat Ashok Udhyan, Pal Road, Jodhpur, Rajasthan";
export const HOSPITAL_EMAIL = "Bonenjoint@gmail.com";
export const MAP_LINK = "https://www.google.com/maps/search/?api=1&query=26.2501888%2C72.9789431";
export const OPD_HOURS = "Mon–Sat, 11:00 AM – 2:00 PM";

// Share images are optional: never imply that a generic operating room depicts a specific treatment.

/**
 * Builds a complete, unique Next.js metadata object for a new page.
 * metadataBase is set per page so the existing root layout.js stays untouched.
 */
export function buildMetadata({ title, description, path, image, imageAlt, type = "website", languages, locale = "en_IN" }) {
  image = image || "/hospital-building-full.jpg";
  imageAlt = imageAlt || "Bone & Joint Hospital building, Jodhpur";
  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: path, ...(languages ? { languages } : {}) },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type,
      locale,
      ...(image ? { images: [{ url: image, alt: imageAlt || title }] } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };
}

const HOSPITAL_ID = `${SITE_URL}/#hospital`;
const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "15 Keshav Nagar, Opposite Samrat Ashok Udhyan, Pal Road",
  addressLocality: "Jodhpur",
  addressRegion: "Rajasthan",
  addressCountry: "IN",
};

export const hospitalSchema = {
  "@context": "https://schema.org",
  "@type": "Hospital",
  "@id": HOSPITAL_ID,
  name: SITE_NAME,
  alternateName: ["Bone & Joint Hospital", "Bone and Joint Hospital", "Bone & Joint Hospital, Jodhpur"],
  description: "Orthopaedic hospital on Pal Road, Jodhpur, for joint replacement, spine surgery, arthroscopy, fractures and trauma.",
  sameAs: ["https://www.facebook.com/BoneandJointHospital/"],
  url: SITE_URL,
  logo: `${SITE_URL}/logo.PNG`,
  image: `${SITE_URL}/hospital-building-full.jpg`,
  telephone: ["+91-92160-80071", "+91-96940-22500", "+91-291-2110000"],
  medicalSpecialty: "Orthopedic",
  address: ADDRESS,
  geo: { "@type": "GeoCoordinates", latitude: 26.2501888, longitude: 72.9789431 },
  hasMap: MAP_LINK,
  areaServed: [
    { "@type": "City", name: "Jodhpur" },
    { "@type": "State", name: "Rajasthan" },
  ],
  availableService: [
    ["Robotic knee replacement", "robotic-knee-replacement"],
    ["Knee replacement", "knee-replacement"],
    ["Hip replacement", "hip-replacement"],
    ["ACL surgery", "acl-surgery"],
    ["Arthroscopic knee and shoulder surgery", "arthroscopic-knee-shoulder-surgery-jodhpur"],
    ["Spine surgery", "microscopic-spine-surgery-jodhpur"],
    ["Fracture surgery", "complex-fracture-surgery-jodhpur"],
  ].map(([name, slug]) => ({ "@type": "MedicalProcedure", name, url: `${SITE_URL}/treatments/${slug}` })),
  // The hospital's emergency is open day and night; the OPD has its own hours.
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "00:00",
    closes: "23:59",
  },
  department: {
    "@type": "MedicalClinic",
    name: "Orthopaedic OPD, Bone & Joint Hospital",
    image: `${SITE_URL}/hospital-building-full.jpg`,
    telephone: "+91-92160-80071",
    address: ADDRESS,
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "11:00",
      closes: "14:00",
    },
  },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Bone & Joint Hospital, Jodhpur",
  alternateName: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": HOSPITAL_ID },
};

export function doctorSchema(d, alternateName) {
  const url = `${SITE_URL}/doctors/${d.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url,
    mainEntity: {
      "@type": "Person",
      "@id": `${url}#doctor`,
      name: d.name,
      ...(alternateName ? { alternateName } : {}),
      url,
      image: d.profile_image || undefined,
      jobTitle: d.primary_specialization,
      description: d.short_description,
      worksFor: { "@id": HOSPITAL_ID },
      ...(d.post_name ? { hasCredential: { "@type": "EducationalOccupationalCredential", name: d.post_name } } : {}),
      ...(d.other_services?.length ? { knowsAbout: d.other_services } : {}),
    },
  };
}

export function procedureSchema({ name, description, path, bodyLocation }) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name,
    description,
    url: `${SITE_URL}${path}`,
    ...(bodyLocation ? { bodyLocation } : {}),
  };
}

export function articleSchema({ title, description, path, published, modified, image, reviewer, lang = "en-IN" }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    inLanguage: lang,
    mainEntityOfPage: `${SITE_URL}${path}`,
    image: image || `${SITE_URL}/hospital-building-full.jpg`,
    datePublished: published,
    dateModified: modified || published,
    author: { "@type": "Organization", "@id": HOSPITAL_ID, name: SITE_NAME, url: SITE_URL },
    publisher: { "@id": HOSPITAL_ID },
    ...(reviewer ? { editor: { "@type": "Person", name: reviewer.name, url: `${SITE_URL}/doctors/${reviewer.slug}` } } : {}),
  };
}

export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
