// Photos for the "Our Hospital" page.
// To add one: put the file in public/our-hospital/ and add { src, alt, caption } to its area.
// Use only real photos of this hospital. No patients, reports or name bands in view without written consent.
export const DRAFTS = Boolean(process.env.SHOW_DRAFTS)

export const AREAS = [
  {
    id: 'building', name: 'Building and Entrance',
    text: 'The hospital is on Pal Road, opposite Samrat Ashok Udhyan.',
    photos: [{ src: '/hospital-building.jpg', alt: 'Bone & Joint Hospital building on Pal Road, Jodhpur', caption: 'The hospital building at dusk' }],
    needed: ['Front view in daylight', 'Main entrance and ramp'],
  },
  {
    id: 'reception', name: 'Reception and Waiting Area',
    text: 'Start here for registration, billing and directions to your doctor.',
    photos: [], needed: ['Reception desk', 'Waiting area', 'Help desk or billing counter'],
  },
  {
    id: 'opd', name: 'OPD Rooms',
    text: 'Where you meet the doctor. OPD runs Monday to Saturday, 11:00 AM to 2:00 PM.',
    photos: [], needed: ['Consultation room', 'Examination area'],
  },
  {
    id: 'operation-theatres', name: 'Operation Theatres',
    text: 'Joint, spine, fracture and arthroscopic operations are done here.',
    photos: [], needed: ['Operation theatre, wide view', 'Theatre lights and table', 'Scrub area'],
  },
  {
    id: 'robotic-system', name: 'Robotic Surgery Equipment',
    text: 'The equipment surgeons use for robotic-assisted joint replacement.',
    photos: [], needed: ['CUVIS machine in the theatre', 'VELYS machine in the theatre', 'Planning screen, no patient name'],
    link: { href: '/robotic-surgery', label: 'How robotic assistance works' },
  },
  {
    id: 'icu', name: 'ICU and Recovery',
    text: 'For patients who need close watching after an operation or a serious injury.',
    photos: [], needed: ['ICU bed and monitors, empty bed', 'Recovery area'],
  },
  {
    id: 'rooms', name: 'Patient Rooms',
    text: 'Where you stay after admission. Ask the reception about room types and charges.',
    photos: [], needed: ['Private room', 'Shared room or ward', 'Attached bathroom'],
  },
  {
    id: 'physiotherapy', name: 'Physiotherapy',
    text: 'Exercises to rebuild movement, strength and balance.',
    photos: [], needed: ['Physiotherapy area', 'Exercise equipment'],
  },
  {
    id: 'tests-pharmacy', name: 'X-Ray, Laboratory and Pharmacy',
    text: 'Tests and medicines during your visit.',
    photos: [], needed: ['X-ray room', 'Laboratory', 'Pharmacy counter'],
  },
  {
    id: 'emergency', name: 'Emergency',
    text: 'Open 24 hours, every day, for accidents and fractures.',
    photos: [], needed: ['Emergency entrance', 'Ambulance'],
    link: { href: '/emergency-trauma', label: 'What to do after an injury' },
  },
]

export const PHOTO_COUNT = AREAS.reduce((n, a) => n + a.photos.length, 0)
// The page joins the menu and Google's page list once it has enough real photos.
export const GALLERY_READY = DRAFTS || PHOTO_COUNT >= 6
