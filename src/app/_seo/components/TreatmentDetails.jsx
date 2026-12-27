// Extra patient information shown under an admin panel treatment.
import JsonLd from './JsonLd'
import TreatmentDoctors from './TreatmentDoctors'
import { Section, Paragraphs, CheckList, FaqList, LinkCards, InlineLink } from './Blocks'
import { breadcrumbSchema, faqSchema, procedureSchema } from '../site'
import { TREATMENTS, detailsFor, treatmentHref } from '../content/treatments'
import { FIXED_PAGES } from '../content/pages'

export default function TreatmentDetails({ service }) {
  const slug = service.service_slug
  const t = detailsFor(slug)
  const path = `/treatments/${slug}`
  const name = service.service_name.trim()
  const related = t
    ? t.related.map((s) => ({ href: treatmentHref(s), title: TREATMENTS[s].name, text: TREATMENTS[s].cardText }))
    : slug === 'robotic-joint-replacement-surgery'
      ? FIXED_PAGES.map((p) => ({ href: `/treatments/${p.slug}`, title: p.name, text: p.text }))
      : null

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema([{ name: 'Home', href: '/' }, { name: 'Treatments', href: '/treatments' }, { name, href: path }]),
          procedureSchema({ name, description: service.short_description?.trim(), path, bodyLocation: t?.bodyLocation }),
          ...(t ? [faqSchema(t.faqs)] : []),
        ]}
      />
      {t && (
        <>
          <Section id="symptoms" title={t.symptomsTitle} subtitle={t.symptomsIntro}>
            <CheckList items={t.symptoms} />
          </Section>
          <Section id="procedure" title={t.procedureTitle} subtitle={t.procedureIntro} tone="gray">
            <ol className="grid md:grid-cols-2 gap-6">
              {t.procedure.map((step, i) => (
                <li key={step.title} className="bg-white rounded-lg p-6 border border-gray-200 flex gap-4">
                  <span aria-hidden="true" className="shrink-0 w-10 h-10 rounded-full bg-[#0077C8] text-white font-bold flex items-center justify-center">{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Section>
          <Section id="recovery" title="Recovery and Aftercare">
            <Paragraphs items={t.recovery} />
            <div className="mt-8"><CheckList items={t.aftercare} /></div>
          </Section>
          <Section id="when-to-consult" title="When to See a Doctor" tone="gray">
            <CheckList items={t.whenToConsult} />
          </Section>
        </>
      )}
      <TreatmentDoctors slug={slug} />
      {t && (
        <Section id="faqs" title={`${name} FAQs`} tone="gray">
          <FaqList faqs={t.faqs} />
        </Section>
      )}
      {related && (
        <Section id="related" title="Related Treatments">
          <LinkCards links={related} />
        </Section>
      )}
      <div className="w-full bg-white px-4 py-10">
        <p className="max-w-330 mx-auto text-sm text-gray-600 leading-relaxed">
          This page is general information and does not replace a doctor’s advice. Read the{' '}
          <InlineLink href="/medical-disclaimer">medical disclaimer</InlineLink>, check{' '}
          <InlineLink href="/patient-information">what to bring to your visit</InlineLink>, or{' '}
          <InlineLink href="/visiting-from-outside-jodhpur">plan a visit from outside Jodhpur</InlineLink>.
        </p>
      </div>
    </>
  )
}
