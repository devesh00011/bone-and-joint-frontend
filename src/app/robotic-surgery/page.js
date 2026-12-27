import Image from 'next/image'
import PageHero from '../_seo/components/PageHero'
import JsonLd from '../_seo/components/JsonLd'
import KneeSteps from '../_seo/components/KneeSteps'
import { Section, Paragraphs, CheckList, FaqList, LinkCards, CtaBand, Sources } from '../_seo/components/Blocks'
import { FIXED_PAGES } from '../_seo/content/pages'
import { MACHINES } from '../_seo/content/robotic'
import { DRAFTS } from '../_seo/content/hospitalPhotos'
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
  const machines = MACHINES.filter((m) => m.confirmed || DRAFTS)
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
          <div className="grid md:grid-cols-2 gap-8">
            {machines.map((m) => (
              <article key={m.name} className="rounded-xl overflow-hidden bg-[#F2F7FC]">
                {m.photo ? <div className="relative aspect-4/3 bg-white"><Image src={m.photo.src} alt={m.photo.alt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-contain" /></div> : DRAFTS && <div className="flex aspect-4/3 items-end bg-[#E6F1FA] p-6 text-[#00205B] border-2 border-dashed border-[#0077C8]/50 rounded-t-xl">
                  <p><span className="block text-sm">Photo needed</span><strong>Your own photo of {m.name}, or one the company allows in writing</strong></p>
                </div>}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[#00205B]">{m.name}</h3>
                  <p className="mt-1 font-medium text-[#0077C8]">{m.maker} · {m.use}</p>
                  <p className="mt-3 text-gray-600 leading-relaxed">{m.text}</p>
                  {!m.confirmed && <p className="mt-4 text-sm font-semibold text-[#00205B]">Draft: hidden on the live website until the hospital confirms this machine.</p>}
                </div>
              </article>
            ))}
          </div>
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
      <Section id="more" title="Read More"><LinkCards links={FIXED_PAGES.map((p) => ({ href: `/treatments/${p.slug}`, title: p.name, text: p.text }))} /></Section>

      <div className="bg-white px-4 pb-12"><div className="max-w-330 mx-auto">
        <Sources items={[
          { label: 'Acta Orthopaedica 2023: robotic-assisted knee replacement', url: 'https://doi.org/10.2340/17453674.2023.9411' },
          { label: 'Journal of Robotic Surgery 2024: robotic-assisted hip replacement', url: 'https://doi.org/10.1007/s11701-024-01949-z' },
          ...machines.filter((m) => m.source).map((m) => m.source),
        ]} />
      </div></div>
      <CtaBand title="Ask If It Suits You" />
    </main>
  )
}
