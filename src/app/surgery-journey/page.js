import InfoPage from '../_seo/components/InfoPage'
import { Section, CheckList, InlineLink } from '../_seo/components/Blocks'
import { JOURNEY } from '../_seo/content/journey'
import { buildMetadata } from '../_seo/site'

export const metadata = buildMetadata({
  title: 'Your Joint Replacement Journey, Step by Step | Bone & Joint Hospital',
  description: 'What happens before, during and after a planned knee or hip replacement: first visit, tests, surgery day, first steps, going home and recovery.',
  path: '/surgery-journey',
})

export default function Page() {
  return (
    <InfoPage title="Your Surgery Journey" path="/surgery-journey" photo={{ src: '/our-hospital/ward.jpg', alt: 'Patient ward with beds and blue privacy curtains', pos: '50% 60%' }} intro="What to expect with a planned knee or hip replacement, from the first visit to recovery at home." ctaTitle="Start With a Consultation">
      <Section id="steps" title="Seven Steps">
        <ol className="journey">
          {JOURNEY.map((s, i) => (
            <li key={s.title}>
              <span aria-hidden="true" className="journey-dot">{i + 1}</span>
              <div className="grid md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-4 md:gap-10">
                <div>
                  <p className="text-sm font-medium text-[#0077C8]">{s.when}</p>
                  <h3 className="text-2xl font-bold text-[#00205B]">{s.title}</h3>
                  <p className="mt-2 text-gray-600 leading-relaxed">{s.text}</p>
                </div>
                <ul className="self-center rounded-xl bg-[#F2F7FC] px-5 py-4 text-[#00205B] space-y-1">
                  {s.bring.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="warning" title="Call Us Quickly If You Notice" tone="blue">
        <CheckList items={['Fever or chills', 'More redness, or fluid from the wound', 'Pain or swelling in the calf', 'Sudden severe joint pain, or you cannot stand']} />
        <p className="mt-6 text-gray-700">For chest pain or trouble breathing, call 112 at once.</p>
      </Section>
      <Section id="next" title="Plan Ahead">
        <p className="text-gray-600 leading-relaxed">
          Read <InlineLink href="/patient-information">what to bring</InlineLink>, <InlineLink href="/guides/knee-replacement-cost">what affects the cost</InlineLink>,{' '}
          <InlineLink href="/insurance-cashless">insurance and cashless</InlineLink> and <InlineLink href="/visiting-from-outside-jodhpur">visiting from outside Jodhpur</InlineLink>. Your own doctor’s advice always comes first.
        </p>
      </Section>
    </InfoPage>
  )
}
