import InfoPage from '@/app/_seo/components/InfoPage'
import { Section, Paragraphs, CheckList, CardGrid, FaqList, LinkCards, InlineLink } from '@/app/_seo/components/Blocks'
import ContactDetails from '@/app/_seo/components/ContactDetails'
import { JOINT_PAGES } from '@/app/_seo/content/pages'
import { buildMetadata, faqSchema } from '@/app/_seo/site'

export const metadata = buildMetadata({
  title: 'Orthopaedic Hospital in Rajasthan | Plan a Jodhpur Visit',
  description: 'Coming to an orthopaedic hospital in Jodhpur from another part of Rajasthan or India? Plan your OPD visit, reports, stay, surgery and follow-up.',
  path: '/visiting-from-outside-jodhpur',
})

const faqs = [
  { q: 'Can I finish the consultation in one day?', a: 'Often you can meet the doctor and have basic tests on the same day, but this depends on the tests you need. Call before you travel, and try to arrive before the OPD opens at 11:00 AM.' },
  { q: 'Should I book surgery before I am examined?', a: 'No. The surgeon needs to examine you and see your scans first. Plan the operation date only after this visit.' },
  { q: 'When can I travel home after surgery?', a: 'It depends on the operation and your recovery. Ask the surgeon before you book tickets, especially for a long road, train or air journey.' },
  { q: 'Can I do physiotherapy in my own town?', a: 'Often yes. Ask for a written exercise plan and discharge summary to share with your local physiotherapist.' },
]

export default function Page() {
  return (
    <InfoPage
      title="Orthopaedic Care in Jodhpur for Patients from Rajasthan and Across India"
      crumbName="Visiting from Outside"
      path="/visiting-from-outside-jodhpur"
      photo={{ src: '/our-hospital/reception-desk.jpg', alt: 'Reception desk at Bone & Joint Hospital, Jodhpur', pos: '50% 35%' }}
      intro="Bone & Joint Hospital is an orthopaedic hospital in Jodhpur, in western Rajasthan. If you are travelling from another part of the state or from another state in India, a little planning can save you a second trip. Here is how to prepare for a consultation or a planned operation."
      extraSchema={[faqSchema(faqs)]}
      ctaTitle="Call Before You Travel"
    >
      <Section id="before" title="Before You Travel">
        <CardGrid cards={[
          { title: 'Call the hospital', text: 'Tell the team your problem and the day you plan to come. Ask whether the doctor you want to see is available that day.' },
          { title: 'Plan around OPD hours', text: 'OPD runs Monday to Saturday, 11:00 AM to 2:00 PM. Reaching Jodhpur the evening before can make the day easier.' },
          { title: 'Collect your reports', text: 'Carry X-ray films, MRI or CT discs, blood reports, old prescriptions and discharge papers.' },
        ]} />
      </Section>

      <Section id="reach" title="Reaching the Hospital" tone="gray">
        <Paragraphs items={[
          'The hospital is at 15 Keshav Nagar, opposite Samrat Ashok Udhyan, on Pal Road in Jodhpur. The city has an airport and railway links, and road routes from Pali, Barmer, Jaisalmer, Nagaur, Bikaner, Jalore and other parts of western Rajasthan.',
          'If walking is difficult, tell the team when you call and ask about help at the entrance.',
        ]} />
        <p className="mt-6">
          <a href="https://www.google.com/maps/search/?api=1&query=26.2501888%2C72.9789431" target="_blank" rel="noopener" className="text-[#0077C8] font-semibold underline underline-offset-4 hover:no-underline">Open the location in Google Maps</a>
        </p>
      </Section>

      <Section id="surgery" title="If You Are Advised Surgery">
        <CheckList items={[
          'Ask how many days to plan for in hospital and in Jodhpur after discharge',
          'Ask for a written estimate that lists what is included',
          'Confirm insurance or scheme approval before you travel back for surgery',
          'Bring a family member who can stay with you',
          'Ask which follow-up visits must be in person',
          'Keep the hospital number and discharge summary with you on the way home',
        ]} />
        <p className="mt-6 text-gray-600">
          Useful pages: <InlineLink href="/guides/knee-replacement-cost">what affects the cost of knee replacement</InlineLink>,{' '}
          <InlineLink href="/insurance-cashless">insurance and cashless</InlineLink> and{' '}
          <InlineLink href="/patient-information">what to bring</InlineLink>.
        </p>
      </Section>

      <Section id="emergency" title="In an Emergency" tone="blue">
        <Paragraphs items={['Do not travel a long distance on your own after a serious accident. Call 112 or go to the nearest emergency department first. A stable patient can be moved later if the treating doctor agrees.']} />
      </Section>

      <Section id="treatments" title="Joint Replacement Information">
        <LinkCards links={JOINT_PAGES.map((p) => ({ href: `/treatments/${p.slug}`, title: p.name, text: p.text }))} />
      </Section>

      <Section id="faqs" title="Travel Questions" tone="gray"><FaqList faqs={faqs} /></Section>

      <Section id="contact" title="Contact the Hospital"><div className="max-w-xl"><ContactDetails /></div></Section>
    </InfoPage>
  )
}
