import PageHero from '../_seo/components/PageHero'
import JsonLd from '../_seo/components/JsonLd'
import PhotoGallery from '../_seo/components/PhotoGallery'
import { CtaBand } from '../_seo/components/Blocks'
import { AREAS, DRAFTS, GALLERY_READY } from '../_seo/content/hospitalPhotos'
import { breadcrumbSchema, buildMetadata } from '../_seo/site'

const path = '/our-hospital'

export const metadata = {
  ...buildMetadata({
    title: 'Our Hospital: Facilities & Infrastructure | Bone & Joint Hospital',
    description: 'Photos of Bone & Joint Hospital, Pal Road, Jodhpur: reception, OPD rooms, wards, X-ray and MRI area, pharmacy and dental room.',
    path,
    image: '/our-hospital/reception-desk.jpg',
    imageAlt: 'Reception desk at Bone & Joint Hospital, Jodhpur',
  }),
  ...(GALLERY_READY ? {} : { robots: { index: false, follow: true } }),
}

export default function Page() {
  // On the live site an area appears only when it has a real photo.
  const areas = AREAS.filter((a) => DRAFTS || a.photos.length)
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Our Hospital', href: path }]
  return (
    <main>
      <JsonLd data={[breadcrumbSchema(crumbs)]} />
      <PageHero title="Facilities & Infrastructure" intro="Look around before you visit, so you know where to go when you arrive." breadcrumbs={crumbs} />
      {areas.length > 1 && (
        <nav aria-label="Hospital areas" className="bg-white border-b border-gray-200 px-4">
          <ul className="max-w-330 mx-auto area-links flex gap-2 overflow-x-auto lg:flex-wrap py-3">
            {areas.map((a) => <li key={a.id} className="shrink-0"><a href={`#${a.id}`} className="inline-flex min-h-11 items-center rounded-full px-4 font-medium text-[#00205B] hover:bg-[#E6F1FA]">{a.name}</a></li>)}
          </ul>
        </nav>
      )}
      <PhotoGallery areas={areas} />
      <CtaBand title="Plan Your Visit" text="OPD: Monday to Saturday, 11:00 AM to 2:00 PM. Emergency: 24 hours, every day." />
    </main>
  )
}
