import { notFound } from 'next/navigation'
import { getServices } from '@/app/_seo/liveData'
import { buildMetadata } from '@/app/_seo/site'
import TreatmentDetails from '@/app/_seo/components/TreatmentDetails'
import { TREATMENT_SEARCH } from '@/app/_seo/content/search'
import ServiceSlugClient from './ServiceSlugClient'

export const revalidate = 600

export async function generateStaticParams() {
  return ((await getServices()) || []).map((item) => ({ slug: item.service_slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const item = (await getServices())?.find((x) => x.service_slug === slug)
  if (!item) return {}
  const clean = (text) => String(text || '').replace(/\s+/g, ' ').trim()
  return buildMetadata({
    title: TREATMENT_SEARCH[slug]?.title || clean(item.meta_title) || `${item.service_name} | Bone & Joint Hospital`,
    // Some admin panel descriptions are only a few words, so use the fuller text instead.
    description: TREATMENT_SEARCH[slug]?.description || clean(item.meta_description?.length >= 70 ? item.meta_description : item.short_description),
    path: `/treatments/${slug}`,
    image: item.service_image || undefined,
    imageAlt: item.service_name,
  })
}

export default async function ServicesSlug({ params }) {
  const { slug } = await params
  const items = await getServices()
  // During an API outage this keeps the last good copy of the page online.
  if (!items) throw new Error('The hospital API did not respond')
  const service = items.find((x) => x.service_slug === slug)
  if (!service) notFound()
  return (
    <>
      <ServiceSlugClient />
      <TreatmentDetails service={service} />
    </>
  )
}
