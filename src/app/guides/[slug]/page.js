import { notFound } from 'next/navigation'
import Link from 'next/link'
import InfoPage from '@/app/_seo/components/InfoPage'
import { Section, Paragraphs, CheckList, FaqList, InlineLink, Sources } from '@/app/_seo/components/Blocks'
import { GUIDES } from '@/app/_seo/content/guides'
import { getDoctors } from '@/app/_seo/liveData'
import { articleSchema, buildMetadata, faqSchema } from '@/app/_seo/site'

export const dynamicParams = false
export const generateStaticParams = () => Object.keys(GUIDES).map((slug) => ({ slug }))

export async function generateMetadata({ params }) {
  const { slug } = await params
  const g = GUIDES[slug]
  if (!g) return {}
  return buildMetadata({ title: g.metaTitle, description: g.metaDescription, path: `/guides/${slug}`, type: 'article' })
}

export default async function GuidePage({ params }) {
  const { slug } = await params
  const g = GUIDES[slug]
  if (!g) notFound()
  const path = `/guides/${slug}`
  const reviewer = g.reviewedBy ? (await getDoctors())?.find((d) => d.slug === g.reviewedBy) : null
  const date = new Date(g.updated).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

  return (
    <InfoPage
      title={g.title}
      path={path}
      parent={{ name: 'Guides', href: '/guides' }}
      intro={g.intro}
      extraSchema={[articleSchema({ title: g.title, description: g.metaDescription, path, published: g.updated, reviewer }), faqSchema(g.faqs)]}
    >
      <p className="seo-container max-w-330 mx-auto px-4 pt-8 text-sm text-gray-600">
        Updated {date}
        {reviewer && <> · Medically reviewed by <InlineLink href={`/doctors/${reviewer.slug}`}>{reviewer.name}</InlineLink></>}
      </p>
      {g.sections.map((s, i) => (
        <Section key={s.title} id={`part-${i + 1}`} title={s.title} tone={i % 2 ? 'gray' : 'white'}>
          {s.list && <CheckList items={s.list} />}
          {s.table && (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] text-left text-gray-600 bg-white border border-gray-200">
                <thead className="bg-[#00205B] text-white">
                  <tr>{s.table.head.map((h, j) => <th key={j} scope="col" className="p-3 font-semibold">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {s.table.rows.map((r) => (
                    <tr key={r[0]} className="border-t border-gray-200 align-top">
                      {r.map((c, j) => (j ? <td key={j} className="p-3">{c}</td> : <th key={j} scope="row" className="p-3 font-semibold text-gray-800">{c}</th>))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {s.paras && <div className={s.list || s.table ? 'mt-6' : ''}><Paragraphs items={s.paras} /></div>}
        </Section>
      ))}
      <Section id="faqs" title="Common Questions" tone="blue"><FaqList faqs={g.faqs} /></Section>
      <Section id="next" title="Read Next">
        <ul className="space-y-2">
          {g.links.map(([href, name]) => (
            <li key={href}><Link href={href} className="text-[#0077C8] font-semibold underline underline-offset-4 hover:no-underline">{name}</Link></li>
          ))}
        </ul>
        <div className="mt-10"><Sources items={g.sources} /></div>
        <p className="mt-6 text-sm text-gray-600">
          This guide is general information and does not replace a doctor’s advice. Read our <InlineLink href="/medical-disclaimer">medical disclaimer</InlineLink>.
        </p>
      </Section>
    </InfoPage>
  )
}
