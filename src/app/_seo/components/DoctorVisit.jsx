// Shown under each doctor's profile: how to meet the doctor, and pages about what they treat.
import { Section, Paragraphs, LinkCards } from './Blocks'
import ContactDetails from './ContactDetails'
import { DOCTOR_SEARCH } from '../content/search'

export default function DoctorVisit({ doctor }) {
  const s = DOCTOR_SEARCH[doctor.slug]
  if (!s) return null
  return (
    <>
      <Section id="visit" title={`How to Consult ${doctor.name}`} tone="gray">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <Paragraphs items={[
            `${doctor.name} is a ${s.role} at Bone & Joint Hospital, Jodhpur.`,
            'OPD runs Monday to Saturday, 11:00 AM to 2:00 PM. Call before you come to check that the doctor is available that day, especially if you are travelling from another city.',
            'Bring your X-rays, MRI or CT scans, blood reports, old prescriptions and a list of your medicines.',
          ]} />
          <ContactDetails />
        </div>
      </Section>
      <Section id="care" title="Read Before Your Visit">
        <LinkCards links={s.care.map(([href, title, text]) => ({ href, title, text }))} />
      </Section>
    </>
  )
}
