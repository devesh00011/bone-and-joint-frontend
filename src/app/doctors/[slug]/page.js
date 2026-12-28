import { notFound } from 'next/navigation'
import { getDoctors } from '@/app/_seo/liveData'
import JsonLd from '@/app/_seo/components/JsonLd'
import { breadcrumbSchema, buildMetadata, doctorSchema } from '@/app/_seo/site'
import { DOCTOR_SEARCH } from '@/app/_seo/content/search'
import DoctorVisit from '@/app/_seo/components/DoctorVisit'
import DoctorSlugClient from './DoctorSlugClient'

export const revalidate = 600

export async function generateStaticParams() {
  return ((await getDoctors()) || []).map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const item = (await getDoctors())?.find((x) => x.slug === slug)
  if (!item) return {}
  const clean = (text) => String(text || '').replace(/\s+/g, ' ').trim()
  return buildMetadata({
    title: DOCTOR_SEARCH[slug]?.title || clean(item.meta_title) || `${item.name} | Bone & Joint Hospital`,
    description: DOCTOR_SEARCH[slug]?.description || clean(item.meta_description || item.short_description),
    path: `/doctors/${slug}`,
    image: item.profile_image || undefined,
    imageAlt: item.name,
  })
}

export default async function DoctorPage({ params }) {
  const { slug } = await params
  const items = await getDoctors()
  // During an API outage this keeps the last good copy of the page online.
  if (!items) throw new Error('The hospital API did not respond')
  const doctor = items.find((x) => x.slug === slug)
  if (!doctor) notFound()
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: 'Home', href: '/' }, { name: 'Doctors', href: '/doctors' }, { name: doctor.name, href: `/doctors/${slug}` }]),
          doctorSchema(doctor, DOCTOR_SEARCH[slug]?.also),
        ]}
      />
      <DoctorSlugClient />
      <DoctorVisit doctor={doctor} />
    </>
  )
}
