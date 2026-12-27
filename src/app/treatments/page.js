import ServiceClient from './ServiceClient'
import { buildMetadata } from '../_seo/site'

export const metadata = buildMetadata({
    title: 'Orthopaedic Treatments in Jodhpur | Bone & Joint Hospital',
    description: 'Treatments at Bone & Joint Hospital, Jodhpur: joint replacement, spine surgery, arthroscopy, fractures, trauma and children’s orthopaedic care.',
    path: '/treatments',
})

export default function Page() {
    return <ServiceClient />
}
