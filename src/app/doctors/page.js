import DoctorClient from './DoctorClient'
import { buildMetadata } from '../_seo/site'

export const metadata = buildMetadata({
    title: 'Orthopaedic Doctors in Jodhpur | Bone & Joint Hospital',
    description: 'Orthopaedic surgeons at Bone & Joint Hospital, Jodhpur, with their qualifications and areas of practice. OPD Monday to Saturday, 11 AM to 2 PM.',
    path: '/doctors',
})

export default function Page() {
    return <DoctorClient />
}
