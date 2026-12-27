// Served at /sitemap.xml. Treatments and doctors come from the admin panel lists.
import { SITE_URL } from './_seo/site'
import { FIXED_PAGES } from './_seo/content/pages'
import { getDoctors, getServices } from './_seo/liveData'

export const revalidate = 600

export default async function sitemap() {
  const [services, doctors] = await Promise.all([getServices(), getDoctors()])
  // During an API outage this keeps the last full sitemap online.
  if (!services || !doctors) throw new Error('The hospital API did not respond')
  const pages = [
    '', '/about', '/treatments', '/doctors', '/contact-us',
    ...FIXED_PAGES.map((p) => `/treatments/${p.slug}`),
    '/insurance-cashless', '/emergency-trauma', '/patient-information', '/faq',
    '/privacy-policy', '/terms-and-conditions', '/medical-disclaimer',
  ]
  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...services.map((x) => ({ url: `${SITE_URL}/treatments/${x.service_slug}`, lastModified: x.updated_at })),
    ...doctors.map((x) => ({ url: `${SITE_URL}/doctors/${x.slug}`, lastModified: x.updated_at })),
  ]
}
