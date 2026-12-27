import TreatmentPage from '@/app/_seo/components/TreatmentPage'
import { TREATMENTS } from '@/app/_seo/content/treatments'
import { buildMetadata } from '@/app/_seo/site'

const slug = 'robotic-knee-replacement'

export const metadata = buildMetadata({
  title: TREATMENTS[slug].metaTitle,
  description: TREATMENTS[slug].metaDescription,
  path: `/treatments/${slug}`,
})

export default function Page() {
  return <TreatmentPage slug={slug} />
}
