import DoctorClient from './DoctorClient'
import { buildMetadata } from '../_seo/site'

export const metadata = buildMetadata({
    title: 'Orthopaedic Doctors in Jodhpur | Bone & Joint Hospital',
    description: 'Orthopaedic surgeons in Jodhpur for joint replacement, spine, arthroscopy and fractures at Bone & Joint Hospital. OPD Monday to Saturday, 11 AM to 2 PM.',
    path: '/doctors',
})

export default function Page() {
    return <DoctorClient />
}
