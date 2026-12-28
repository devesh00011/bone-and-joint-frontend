import PageHero from '../_seo/components/PageHero'
import JsonLd from '../_seo/components/JsonLd'
import MachineCards, { machinesFor } from '../_seo/components/MachineCards'
import KneeSteps from '../_seo/components/KneeSteps'
import { Section, Paragraphs, CheckList, FaqList, LinkCards, CtaBand, Sources } from '../_seo/components/Blocks'
import { JOINT_PAGES } from '../_seo/content/pages'
import { breadcrumbSchema, buildMetadata, faqSchema } from '../_seo/site'

const path = '/robotic-surgery'

export const metadata = buildMetadata({
  title: 'Robotic Joint Replacement Technology in Jodhpur | Bone & Joint Hospital',
  description: 'See how robotic assistance works in knee and hip replacement, step by step, what studies show, and what to ask your surgeon in Jodhpur.',
  path,
})

const faqs = [
  { q: 'Does the robot operate by itself?', a: 'No. The surgeon makes the plan, supervises every step and can stop the system at any time.' },
  { q: 'Is robotic surgery better than conventional surgery?', a: 'Studies show more accurate alignment on average. They have not shown an important difference in pain or function for most patients. Ask your surgeon what it could mean for you.' },
  { q: 'Can every patient have it?', a: 'No. It depends on your joint, your general health and the surgeon’s assessment.' },
  { q: 'Does it cost more?', a: 'It may. Ask for a written estimate for both methods and check with your insurer what is covered.' },
]

export default function Page() {
  const machines = machinesFor()
  const crumbs = [{ name: 'Home', href: '/' }, { name: 'Robotic Surgery', href: path }]
  return (
    <main>
      <JsonLd data={[breadcrumbSchema(crumbs), faqSchema(faqs)]} />
      <PageHero title="Robotic-Assisted Joint Replacement" intro="The surgeon operates. The robotic system helps plan the implant position and follow that plan." breadcrumbs={crumbs} />

      <section aria-labelledby="steps" className="bg-[#001640] text-white px-4 py-12 lg:py-20">
        <div className="max-w-330 mx-auto">
          <h2 id="steps" className="scroll-mt-28 mb-8 text-3xl md:text-4xl font-bold">See It Step by Step</h2>
          <KneeSteps />
        </div>
      </section>

      {machines.length > 0 && (
        <Section id="machines" title="The Equipment">
          <MachineCards machines={machines} />
        </Section>
      )}

      <Section id="evidence" title="What Studies Show" tone="gray">
        <Paragraphs items={[
          'Robotic assistance helps surgeons place implants closer to the plan. In hip replacement trials, differences in leg length were smaller on average.',
          'Pain relief and movement were similar to conventional surgery in most studies. A good result also depends on the diagnosis, the surgeon, your health and your exercises.',
        ]} />
      </Section>

      <Section id="ask" title="Questions to Ask Your Surgeon">
        <CheckList items={[
          'Do I need a replacement now, or can other treatment help?',
          'Would robotic assistance change anything for my joint?',
          'Which system and which implant would you use?',
          'What are the risks for me?',
          'What will it cost with and without robotic assistance?',
          'How long should I plan for recovery?',
        ]} />
      </Section>

      <Section id="faqs" title="Common Questions" tone="gray"><FaqList faqs={faqs} /></Section>
      <Section id="more" title="Read More"><LinkCards links={JOINT_PAGES.map((p) => ({ href: `/treatments/${p.slug}`, title: p.name, text: p.text }))} /></Section>

      <div className="bg-white px-4 pb-12"><div className="max-w-330 mx-auto">
        <Sources items={[
          { label: 'Acta Orthopaedica 2023: robotic-assisted knee replacement', url: 'https://doi.org/10.2340/17453674.2023.9411' },
          { label: 'Journal of Robotic Surgery 2024: robotic-assisted hip replacement', url: 'https://doi.org/10.1007/s11701-024-01949-z' },
          ...new Map(machines.filter((m) => m.source).map((m) => [m.source.url, m.source])).values(),
        ]} />
      </div></div>
      <CtaBand title="Ask If It Suits You" />
    </main>
  )
}
