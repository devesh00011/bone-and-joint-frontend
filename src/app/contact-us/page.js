import ContactClient from './ContactClient'
import { buildMetadata } from '../_seo/site'

export const metadata = buildMetadata({
    title: 'Contact Bone & Joint Hospital, Jodhpur | Phone & Map',
    description: 'Address, map and phone numbers for Bone & Joint Hospital, 15 Keshav Nagar, Pal Road, Jodhpur. OPD Monday to Saturday, 11 AM to 2 PM. Emergency 24 hours.',
    path: '/contact-us',
})

export default function Page() {
    return <ContactClient />
}
