import InfoPage from '@/app/_seo/components/InfoPage'
import TreatmentDoctors from '@/app/_seo/components/TreatmentDoctors'
import { Section, Paragraphs, CheckList, FaqList, InlineLink, CtaBand } from '@/app/_seo/components/Blocks'
import { HINDI_PAGE } from '@/app/_seo/content/pages'
import { articleSchema, buildMetadata, faqSchema } from '@/app/_seo/site'

const title = 'जोधपुर में घुटना प्रत्यारोपण (Knee Replacement)'
const description = 'घुटना बदलने का ऑपरेशन कब ज़रूरी हो सकता है, रोबोटिक और सामान्य तरीके में क्या अंतर है, जोखिम, रिकवरी और खर्च की जानकारी सरल हिन्दी में।'

export const metadata = buildMetadata({
  title: 'जोधपुर में घुटना प्रत्यारोपण | Bone & Joint Hospital',
  description,
  path: HINDI_PAGE,
  locale: 'hi_IN',
  languages: { 'en-IN': '/treatments/knee-replacement', 'hi-IN': HINDI_PAGE },
})

const faqs = [
  { q: 'क्या रोबोट अपने आप ऑपरेशन करता है?', a: 'नहीं। ऑपरेशन सर्जन ही करते हैं। रोबोटिक सिस्टम नाप लेने और औज़ार को सही दिशा देने में मदद करता है।' },
  { q: 'क्या हर घुटने के दर्द में ऑपरेशन ज़रूरी है?', a: 'नहीं। कई मरीज़ों को दवा, व्यायाम और फिजियोथेरेपी से आराम मिलता है। ऑपरेशन पर तब विचार होता है जब घुटना काफ़ी घिस गया हो और दूसरे इलाज से पर्याप्त आराम न मिले।' },
  { q: 'ऑपरेशन के बाद चलना कब शुरू होता है?', a: 'ज़्यादातर मरीज़ ऑपरेशन के बाद जल्दी ही सहारे से चलना शुरू करते हैं। सही समय आपकी सेहत और डॉक्टर की सलाह पर निर्भर करता है।' },
  { q: 'घुटना प्रत्यारोपण का खर्च कितना है?', a: 'खर्च ऑपरेशन के प्रकार, इम्प्लांट और अस्पताल में रहने के दिनों पर निर्भर करता है। जाँच के बाद अस्पताल से लिखित अनुमान माँगें।' },
  { q: 'OPD का समय क्या है?', a: 'OPD सोमवार से शनिवार, सुबह 11:00 बजे से दोपहर 2:00 बजे तक है। इमरजेंसी सेवा 24 घंटे है।' },
]

export default function Page() {
  return (
    <div lang="hi">
      <InfoPage
        title={title}
        home="होम"
        crumbName="घुटना प्रत्यारोपण"
        path={HINDI_PAGE}
        intro="घुटना प्रत्यारोपण में घुटने की घिसी हुई सतह हटाकर उसकी जगह कृत्रिम जोड़ लगाया जाता है। यहाँ जानिए कि इसकी ज़रूरत कब पड़ सकती है और फ़ैसला लेने से पहले क्या पूछना चाहिए।"
        extraSchema={[articleSchema({ title, description, path: HINDI_PAGE, published: '2026-12-27', lang: 'hi-IN' }), faqSchema(faqs)]}
        cta={false}
      >
        <Section id="signs" title="डॉक्टर को कब दिखाएँ">
          <CheckList items={[
            'घुटने का दर्द कुछ हफ़्तों से ठीक नहीं हो रहा',
            'चलने, सीढ़ी चढ़ने या पालथी मारकर बैठने में तकलीफ़',
            'घुटने में बार-बार सूजन या जकड़न',
            'दर्द की वजह से नींद खुल जाना',
            'पैर का टेढ़ा होते जाना',
            'घुटना अटकना या अचानक जवाब दे देना',
          ]} />
          <p className="mt-6 text-gray-600">
            चोट के बाद पैर पर वज़न न डाल पाएँ, या घुटना लाल और गर्म हो और साथ में बुखार हो, तो तुरंत डॉक्टर को दिखाएँ।
          </p>
        </Section>

        <Section id="treatment" title="ऑपरेशन से पहले कौन-से इलाज होते हैं" tone="gray">
          <Paragraphs items={[
            'इलाज अक्सर दवा, व्यायाम, फिजियोथेरेपी और वज़न कम करने से शुरू होता है। कुछ मरीज़ों को सहारे या इंजेक्शन की सलाह दी जा सकती है।',
            'जब जोड़ बहुत घिस चुका हो और इन तरीकों से पर्याप्त आराम न मिले, तब डॉक्टर आधे (partial) या पूरे (total) घुटना प्रत्यारोपण पर बात कर सकते हैं।',
          ]} />
        </Section>

        <Section id="robotic" title="रोबोटिक और सामान्य ऑपरेशन में अंतर">
          <Paragraphs items={[
            'दोनों तरीकों में ऑपरेशन सर्जन ही करते हैं। रोबोटिक तरीके में सर्जन पहले कंप्यूटर पर घुटने की योजना बनाते हैं और फिर रोबोटिक औज़ार की मदद से उसी योजना के अनुसार हड्डी तैयार करते हैं।',
            'अध्ययनों में रोबोटिक तरीके से पैर की सीध योजना के ज़्यादा करीब पाई गई है। लेकिन दर्द में आराम, चलने-फिरने और जोखिम में अब तक कोई बड़ा अंतर साबित नहीं हुआ है। रोबोटिक ऑपरेशन में समय ज़्यादा लग सकता है।',
            'आपके लिए कौन-सा तरीका ठीक है, यह जाँच के बाद ही तय होता है।',
          ]} />
          <p className="mt-6 text-gray-600">
            अंग्रेज़ी में विस्तार से पढ़ें: <InlineLink href="/guides/robotic-vs-conventional-knee-replacement">Robotic vs Conventional Knee Replacement</InlineLink>
          </p>
        </Section>

        <Section id="risks" title="जोखिम" tone="blue">
          <Paragraphs items={['हर ऑपरेशन में कुछ जोखिम होते हैं। घुटना प्रत्यारोपण में संक्रमण, खून का थक्का, जकड़न, लगातार दर्द, इम्प्लांट का ढीला होना और दोबारा ऑपरेशन की ज़रूरत हो सकती है। अपने सर्जन से पूछें कि आपकी उम्र और बीमारियों के हिसाब से जोखिम कितना है।']} />
        </Section>

        <Section id="recovery" title="ऑपरेशन के बाद">
          <CheckList items={[
            'फिजियोथेरेपिस्ट के बताए व्यायाम रोज़ करें',
            'सलाह के अनुसार वॉकर या छड़ी का उपयोग करें',
            'घाव को साफ़ और सूखा रखें',
            'दवाएँ समय पर लें और फ़ॉलो-अप पर आएँ',
            'घर के फ़र्श से फिसलने वाली चीज़ें हटा दें',
            'बुखार, घाव से मवाद, पिंडली में दर्द या साँस फूलने पर तुरंत संपर्क करें',
          ]} />
        </Section>

        <TreatmentDoctors slug="knee-replacement" lang="hi" />

        <Section id="faqs" title="अक्सर पूछे जाने वाले सवाल" tone="gray"><FaqList faqs={faqs} /></Section>

        <Section id="contact" title="पता और संपर्क">
          <div className="text-gray-700 space-y-2">
            <p>15 केशव नगर, सम्राट अशोक उद्यान के सामने, पाल रोड, जोधपुर, राजस्थान</p>
            <p>फ़ोन: <a href="tel:+919216080071" className="text-[#007D96] font-semibold underline">+91 92160 80071</a>, <a href="tel:02912110000" className="text-[#007D96] font-semibold underline">0291-2110000</a></p>
            <p>OPD: सोमवार से शनिवार, सुबह 11:00 से दोपहर 2:00 बजे</p>
            <p className="text-sm pt-4">यह सामान्य जानकारी है और डॉक्टर की सलाह की जगह नहीं ले सकती।</p>
          </div>
        </Section>
        <CtaBand title="डॉक्टर से सलाह लें" text="अपॉइंटमेंट बुक करें या अस्पताल को फ़ोन करें।" />
      </InfoPage>
    </div>
  )
}
