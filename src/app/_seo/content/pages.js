import { GALLERY_READY } from './hospitalPhotos'

// The fixed treatment pages and guides. Kept apart from the long page text so menus stay light.
export const FIXED_PAGES = [
  { slug: 'robotic-knee-replacement', name: 'Robotic Knee Replacement', text: 'How robotic assistance is used in knee replacement, and who it may suit.' },
  { slug: 'robotic-hip-replacement', name: 'Robotic Hip Replacement', text: 'How robotic assistance is used in hip replacement, and what studies show.' },
  { slug: 'knee-replacement', name: 'Knee Replacement', text: 'Total and partial knee replacement, risks and recovery.' },
  { slug: 'hip-replacement', name: 'Hip Replacement', text: 'When hip replacement may be considered, and what recovery involves.' },
  { slug: 'acl-surgery', name: 'ACL Surgery', text: 'When a torn ACL needs surgery, and how recovery works.' },
]

export const JOINT_PAGES = FIXED_PAGES.filter((p) => p.slug !== 'acl-surgery')

export const GUIDE_LINKS = [
  { href: '/guides/how-to-choose-an-orthopaedic-hospital', name: 'How to Choose an Orthopaedic Hospital', text: 'What to check before you pick a hospital or surgeon.' },
  { href: '/guides/robotic-vs-conventional-knee-replacement', name: 'Robotic vs Conventional Knee Replacement', text: 'How the two methods differ and what studies show.' },
  { href: '/guides/knee-replacement-cost', name: 'Knee Replacement Cost', text: 'What affects the bill and what a written estimate should show.' },
  { href: '/guides/knee-pain-when-to-see-a-doctor', name: 'Knee Pain: When to See a Doctor', text: 'Common causes, home care and warning signs.' },
  { href: '/guides/slipped-disc-when-is-surgery-needed', name: 'Slipped Disc: When Is Surgery Needed?', text: 'Symptoms, treatment steps and emergency signs.' },
]

export const HINDI_PAGE = '/hi/ghutna-pratyaropan-jodhpur'

export const HELP_LINKS = [
  ...(GALLERY_READY ? [{ href: '/our-hospital', name: 'Our Hospital' }] : []),
  { href: '/robotic-surgery', name: 'Robotic Surgery' },
  { href: '/surgery-journey', name: 'Your Surgery Journey' },
  { href: '/guides', name: 'Patient Guides' },
  { href: '/visiting-from-outside-jodhpur', name: 'Visiting from Outside Jodhpur' },
  { href: '/patient-information', name: 'What to Bring' },
  { href: '/insurance-cashless', name: 'Insurance & Cashless' },
  { href: '/emergency-trauma', name: 'Emergency & Trauma' },
  { href: '/faq', name: 'FAQs' },
  { href: HINDI_PAGE, name: 'घुटना प्रत्यारोपण (हिन्दी)' },
]
