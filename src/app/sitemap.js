// Served at /sitemap.xml. Treatments and doctors come from the admin panel lists.
import { SITE_URL } from './_seo/site'
import { FIXED_PAGES, GUIDE_LINKS, HINDI_PAGE } from './_seo/content/pages'
import { GALLERY_READY } from './_seo/content/hospitalPhotos'
import { getBlogs, getDoctors, getServices } from './_seo/liveData'

export const revalidate = 600

export default async function sitemap() {
  const [services, doctors, blogs] = await Promise.all([getServices(), getDoctors(), getBlogs()])
  // During an API outage this keeps the last full sitemap online.
  if (!services || !doctors || !blogs) throw new Error('The hospital API did not respond')
  const pages = [
    '', '/about', '/treatments', '/doctors', '/contact-us',
    ...FIXED_PAGES.map((p) => `/treatments/${p.slug}`),
    '/guides', ...GUIDE_LINKS.map((g) => g.href), HINDI_PAGE, '/visiting-from-outside-jodhpur', '/blogs', '/robotic-surgery', '/surgery-journey',
    ...(GALLERY_READY ? ['/our-hospital'] : []),
    '/insurance-cashless', '/emergency-trauma', '/patient-information', '/faq',
    '/privacy-policy', '/terms-and-conditions', '/medical-disclaimer',
  ]
  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...services.map((x) => ({ url: `${SITE_URL}/treatments/${x.service_slug}`, lastModified: x.updated_at })),
    ...blogs.map((x) => ({ url: `${SITE_URL}/blogs/category/${x.blog_slug}`, lastModified: x.updated_at })),
    ...doctors.map((x) => ({ url: `${SITE_URL}/doctors/${x.slug}`, lastModified: x.updated_at })),
  ]
}
