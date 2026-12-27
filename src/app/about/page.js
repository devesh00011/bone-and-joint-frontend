import AboutClient from './AboutClient'
import { buildMetadata } from '../_seo/site'
import { getAbout } from '../_seo/liveData'

export const revalidate = 600

export const metadata = buildMetadata({
    title: 'About Us | Bone & Joint Hospital, Jodhpur',
    description: 'About Bone & Joint Hospital and Research Centre, Jodhpur: orthopaedic, spine, sports injury and trauma care, and the doctors who provide it.',
    path: '/about',
})

export default async function Page() {
    return <AboutClient initialData={await getAbout()} />
}
