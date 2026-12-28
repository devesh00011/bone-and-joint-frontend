// Google titles, descriptions and headings for the pages whose text comes from the admin panel.
// These replace the admin panel's "meta title" and "meta description" on the website. One page per main search, so pages do not compete.
// Keep them factual: no "best", "expert", "advanced", "painless" or promised results (NMC advertising guidelines).

export const TREATMENT_SEARCH = {
  'robotic-joint-replacement-surgery': {
    h1: 'Robotic Joint Replacement Surgery in Jodhpur',
    title: 'Joint Replacement Surgery in Jodhpur | Knee & Hip',
    description: 'Joint replacement surgery in Jodhpur for knee and hip arthritis, with robotic-assisted and conventional options. See the doctors, steps and how to book.',
  },
  'microscopic-spine-surgery-jodhpur': {
    h1: 'Microscopic Spine Surgery in Jodhpur',
    title: 'Spine Surgery in Jodhpur | Slipped Disc & Sciatica Care',
    description: 'Spine surgery in Jodhpur: when a slipped disc, sciatica or spinal stenosis needs an operation, how microscopic surgery is done, and which doctor to see.',
  },
  'arthroscopic-knee-shoulder-surgery-jodhpur': {
    h1: 'Arthroscopic Knee and Shoulder Surgery in Jodhpur',
    title: 'Arthroscopic Surgery in Jodhpur | Knee & Shoulder',
    description: 'Arthroscopic (keyhole) surgery in Jodhpur for ligament, meniscus and shoulder injuries: when it is needed, how it is done, recovery and which doctor to see.',
  },
  'complex-fracture-surgery-jodhpur': {
    h1: 'Complex Fracture Surgery in Jodhpur',
    title: 'Fracture Surgery in Jodhpur | Complex Fracture Care',
    description: 'Fracture treatment in Jodhpur, from plaster to surgery with plates, rods and screws. Emergency open 24 hours on Pal Road, opposite Samrat Ashok Udhyan.',
  },
  'minimally-invasive-trauma-surgery-jodhpur': {
    h1: 'Minimally Invasive Trauma Surgery in Jodhpur',
    title: 'Minimally Invasive Trauma Surgery in Jodhpur',
    description: 'Some fractures can be fixed through small cuts. Learn when minimally invasive trauma surgery is considered and which doctor to see in Jodhpur.',
  },
  'advanced-trauma-care-center': {
    h1: 'Trauma Care Centre in Jodhpur',
    title: 'Trauma Centre in Jodhpur | Accident & Fracture Care',
    description: 'Trauma care in Jodhpur for road accidents, fractures and joint injuries. Emergency open 24 hours on Pal Road. Call +91 92160-80071.',
  },
  'pediatric-orthopedic-surgery-jodhpur': {
    h1: 'Paediatric Orthopaedic Care in Jodhpur',
    title: 'Paediatric Orthopaedic Care in Jodhpur | Children’s Bones',
    description: 'Bone and joint care for children in Jodhpur: fractures, limping, flat feet and bow legs. When to see a doctor and what happens at the visit.',
  },
  'foot-ankle-surgery-jodhpur': {
    h1: 'Foot and Ankle Surgery in Jodhpur',
    title: 'Foot & Ankle Surgery in Jodhpur | Bone & Joint Hospital',
    description: 'Foot and ankle care in Jodhpur for fractures, ligament injuries, heel pain and deformities. OPD Monday to Saturday, 11 AM to 2 PM, on Pal Road.',
  },
  'neurotrauma-surgery': {
    h1: 'Neurotrauma Surgery in Jodhpur',
    title: 'Neurotrauma Surgery in Jodhpur | Head & Spine Injury',
    description: 'Information on neurotrauma care in Jodhpur for head and spine injuries. For a serious injury, call 112 or go to the nearest emergency department.',
  },
  'dental-maxillofacial-surgery-jodhpur': {
    h1: 'Dental and Maxillofacial Surgery in Jodhpur',
    title: 'Maxillofacial Surgery in Jodhpur | Jaw & Face Injuries',
    description: 'Dental and maxillofacial surgery in Jodhpur for jaw fractures, face injuries and jaw problems. Call the hospital to check which day the doctor is available.',
  },
  'plastic-reconstructive-surgery-jodhpur': {
    h1: 'Plastic and Reconstructive Surgery in Jodhpur',
    title: 'Plastic & Reconstructive Surgery in Jodhpur',
    description: 'Plastic and reconstructive surgery in Jodhpur for wounds, burns and deformities after injury. Call the hospital to check which day the doctor is available.',
  },
}

// also: other ways the name is written. role: used in the page text. care: pages about the problems this doctor treats.
export const DOCTOR_SEARCH = {
  'dr-kamlesh-malviya': {
    title: 'Dr. Kamlesh Malviya | Joint Replacement Surgeon, Jodhpur',
    description: 'Dr. Kamlesh Malviya, MS (Ortho), is a knee and hip replacement surgeon at Bone & Joint Hospital, Jodhpur. See treatments, OPD hours and how to book.',
    also: ['Dr Kamlesh Malviya'],
    role: 'joint replacement surgeon',
    care: [
      ['/treatments/robotic-knee-replacement', 'Robotic Knee Replacement', 'How robotic assistance is used, and who it may suit.'],
      ['/treatments/knee-replacement', 'Knee Replacement', 'Total and partial knee replacement, risks and recovery.'],
      ['/treatments/hip-replacement', 'Hip Replacement', 'When it may be considered, and what recovery involves.'],
    ],
  },
  'dr-rajnish-sharma': {
    title: 'Dr. Rajnish Sharma | ACL & Arthroscopy Surgeon, Jodhpur',
    description: 'Dr. Rajnish Sharma, MS (Ortho), is an arthroscopy and joint replacement surgeon at Bone & Joint Hospital, Jodhpur. See treatments, OPD hours and how to book.',
    also: ['Dr Rajnish Sharma'],
    role: 'arthroscopy and joint replacement surgeon',
    care: [
      ['/treatments/acl-surgery', 'ACL Surgery', 'When a torn ACL needs surgery, and how recovery works.'],
      ['/treatments/arthroscopic-knee-shoulder-surgery-jodhpur', 'Arthroscopic Surgery', 'Keyhole surgery for the knee and shoulder.'],
      ['/treatments/knee-replacement', 'Knee Replacement', 'Total and partial knee replacement, risks and recovery.'],
    ],
  },
  'dr-hariram-vishnoi': {
    title: 'Dr. Hariram Vishnoi | Fracture Surgeon in Jodhpur',
    description: 'Dr. Hariram Vishnoi, MS (Ortho), is a fracture and trauma surgeon at Bone & Joint Hospital, Jodhpur. See treatments, OPD hours and how to book.',
    also: ['Dr Hariram Vishnoi'],
    role: 'fracture and trauma surgeon',
    care: [
      ['/treatments/complex-fracture-surgery-jodhpur', 'Fracture Surgery', 'From plaster to plates, rods and screws.'],
      ['/treatments/minimally-invasive-trauma-surgery-jodhpur', 'Minimally Invasive Trauma Surgery', 'Fixing some fractures through small cuts.'],
      ['/emergency-trauma', 'Emergency and Trauma', 'What to do after an accident. Open 24 hours.'],
    ],
  },
  'dr-deepak-shekhawat': {
    title: 'Dr. Deepak Singh Shekhawat | Spine Surgeon in Jodhpur',
    description: 'Dr. Deepak Singh Shekhawat, MS (Ortho), is a spine surgeon at Bone & Joint Hospital, Jodhpur. See treatments, OPD hours and how to book.',
    also: ['Dr Deepak Singh Shekhawat', 'Dr Deepak Shekhawat', 'Dr Deepak Singh'],
    role: 'spine surgeon',
    care: [
      ['/treatments/microscopic-spine-surgery-jodhpur', 'Spine Surgery', 'When a disc or nerve problem needs an operation.'],
      ['/guides/slipped-disc-when-is-surgery-needed', 'Slipped Disc Guide', 'Symptoms, treatment steps and emergency signs.'],
    ],
  },
}
