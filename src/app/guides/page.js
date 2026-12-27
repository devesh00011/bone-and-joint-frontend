import InfoPage from '@/app/_seo/components/InfoPage'
import { Section, LinkCards } from '@/app/_seo/components/Blocks'
import { GUIDE_LINKS, HINDI_PAGE } from '@/app/_seo/content/pages'
import { buildMetadata } from '@/app/_seo/site'

export const metadata = buildMetadata({
  title: 'Patient Guides: Knee, Hip and Spine | Bone & Joint Hospital',
  description: 'Plain-language guides on knee pain, knee replacement methods and costs, slipped disc and sciatica, from Bone & Joint Hospital, Jodhpur.',
  path: '/guides',
})

export default function Page() {
  return (
    <InfoPage
      title="Patient Guides"
      path="/guides"
      intro="Simple guides to help you understand common bone, joint and spine problems before you see a doctor."
    >
      <Section id="all-guides" title="All Guides">
        <LinkCards
          more="Read guide →"
          links={[
            ...GUIDE_LINKS.map((g) => ({ href: g.href, title: g.name, text: g.text })),
            { href: HINDI_PAGE, title: 'घुटना प्रत्यारोपण की जानकारी', text: 'घुटना बदलने के ऑपरेशन की जानकारी हिन्दी में।' },
          ]}
        />
      </Section>
    </InfoPage>
  )
}
