// Shows the doctors who list this treatment on their own page.
import { Section, LinkCards } from './Blocks'
import { TREATMENT_DOCTORS } from '../content/treatments'
import { getDoctors } from '../liveData'

export default async function TreatmentDoctors({ slug, lang = 'en' }) {
  const slugs = TREATMENT_DOCTORS[slug]
  if (!slugs) return null
  const doctors = ((await getDoctors()) || []).filter((d) => slugs.includes(d.slug))
  if (!doctors.length) return null
  return (
    <Section id="doctors" title={lang === 'hi' ? 'किस डॉक्टर से मिलें' : 'Doctors You Can Consult'}>
      <LinkCards
        more={lang === 'hi' ? 'डॉक्टर के बारे में पढ़ें →' : 'View profile →'}
        links={doctors.map((d) => ({ href: `/doctors/${d.slug}`, title: d.name, text: [d.post_name, d.primary_specialization].filter(Boolean).join(' · ') }))}
      />
    </Section>
  )
}
