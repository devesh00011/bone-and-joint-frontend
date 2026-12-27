// Photos for the "Our Hospital" page.
// To add one: put the file in public/our-hospital/ and add { src, alt, caption } to its area.
// tall: true gives a photo two rows. pos sets which part stays in view when a tile is cropped.
// Use only real photos of this hospital. No patients, reports or name bands in view without written consent.
export const DRAFTS = Boolean(process.env.SHOW_DRAFTS)

export const AREAS = [
  {
    id: 'building', name: 'Building and Entrance',
    text: 'The hospital is on Pal Road, opposite Samrat Ashok Udhyan.',
    photos: [{ src: '/hospital-building-full.jpg', alt: 'Bone & Joint Hospital building on Pal Road, Jodhpur', caption: 'The hospital building at dusk', whole: true, pos: '65% 50%' }],
    needed: ['Front view in daylight', 'Main entrance and ramp'],
  },
  {
    id: 'reception', name: 'Reception and Waiting Area',
    text: 'Start here for registration, billing and directions to your doctor.',
    photos: [
      { src: '/our-hospital/reception-desk.jpg', alt: 'Reception desk at Bone & Joint Hospital, Jodhpur, with the hospital emblem on the wall', caption: 'Reception desk' },
      { src: '/our-hospital/waiting-hall.jpg', alt: 'Waiting hall with rows of cushioned benches', caption: 'Waiting hall' },
      { src: '/our-hospital/waiting-area-prayer-space.jpg', alt: 'Waiting benches beside a small prayer space', caption: 'Seating and prayer space' },
    ],
    needed: [],
  },
  {
    id: 'opd', name: 'OPD Rooms',
    text: 'Where you meet the doctor. OPD runs Monday to Saturday, 11:00 AM to 2:00 PM.',
    photos: [
      { src: '/our-hospital/consultation-room.jpg', alt: 'Consultation room with a desk, examination couch and X-ray viewing screen', caption: 'Consultation room with examination couch' },
      { src: '/our-hospital/consultation-room-door.jpg', alt: 'Open door to the consultation room of Dr. Kamlesh Malviya', caption: 'Dr. Kamlesh Malviya’s room', pos: '30% 30%' },
      { src: '/our-hospital/doctor-desk.jpg', alt: 'Doctor’s desk with an X-ray viewing screen on the wall', caption: 'Doctor’s desk and X-ray viewer' },
    ],
    needed: [],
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
    photos: [
      { src: '/our-hospital/ward.jpg', alt: 'Patient ward with numbered beds and blue privacy curtains', caption: 'Ward with curtains around each bed' },
      { src: '/our-hospital/nursing-station.jpg', alt: 'Medicine and supplies trolley at the nursing station', caption: 'Nursing station', tall: true },
      { src: '/our-hospital/ward-bright.jpg', alt: 'Ward beds beside large windows', caption: 'Beds near the windows' },
      { src: '/our-hospital/ward-team.jpg', alt: 'Six staff members in white coats at the ward desk', caption: 'Our team at the ward desk', pos: '80% 60%' },
      { src: '/our-hospital/wheelchairs-stretcher.jpg', alt: 'Two wheelchairs and a stretcher trolley ready for patients', caption: 'Wheelchairs and stretcher' },
    ],
    needed: ['Private room', 'Attached bathroom'],
  },
  {
    id: 'physiotherapy', name: 'Physiotherapy',
    text: 'Exercises to rebuild movement, strength and balance.',
    photos: [], needed: ['Physiotherapy area', 'Exercise equipment'],
  },
  {
    id: 'tests-pharmacy', name: 'X-Ray, Laboratory and Pharmacy',
    text: 'Tests and medicines during your visit.',
    photos: [
      { src: '/our-hospital/pharmacy.jpg', alt: 'Pharmacy counter with medicine shelves behind it', caption: 'Pharmacy counter' },
      { src: '/our-hospital/xray-mri-rooms.jpg', alt: 'Doors to the X-ray room, console room and M.R.I. room, with signs in English and Hindi', caption: 'X-ray and MRI rooms' },
      { src: '/our-hospital/imaging-waiting-area.jpg', alt: 'Seating outside the X-ray and MRI rooms', caption: 'Seating outside the X-ray rooms' },
    ],
    needed: ['X-ray machine', 'Laboratory'],
  },
  {
    id: 'dental', name: 'Dental Room',
    text: 'A separate room for dental check-ups and treatment.',
    photos: [{ src: '/our-hospital/dental-room.jpg', alt: 'Dental treatment chair and equipment in the dental room', caption: 'Dental chair' }],
    needed: [],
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
