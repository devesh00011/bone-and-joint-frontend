import TreatmentPage from '@/app/_seo/components/TreatmentPage'
import { TREATMENTS } from '@/app/_seo/content/treatments'
import { HINDI_PAGE } from '@/app/_seo/content/pages'
import { buildMetadata } from '@/app/_seo/site'

const slug = 'knee-replacement'

export const metadata = buildMetadata({
  title: TREATMENTS[slug].metaTitle,
  description: TREATMENTS[slug].metaDescription,
  path: `/treatments/${slug}`,
  languages: { 'en-IN': `/treatments/${slug}`, 'hi-IN': HINDI_PAGE },
})

export default function Page() {
  return <TreatmentPage slug={slug} />
}
