// "Where does it hurt?" on the home page. General information, not a diagnosis.
// doctors: who usually sees this problem, from the treatments on their own pages. After an accident, INJURY_DOCTORS is shown instead,
// except for the neck and back.
export const INJURY_DOCTORS = ['dr-hariram-vishnoi']
export const SPINE = ['neck', 'back']
export const BODY_PARTS = [
  { id: 'neck', doctors: ['dr-deepak-shekhawat'], name: 'Neck', dots: [[150, 112]], causes: ['Muscle strain', 'Wear in the neck joints', 'A disc pressing on a nerve'], see: 'Pain goes down your arm, or your hand feels numb or weak.', href: '/treatments/microscopic-spine-surgery-jodhpur', link: 'Spine care' },
  { id: 'shoulder', doctors: ['dr-rajnish-sharma'], name: 'Shoulder', dots: [[92, 146], [208, 146]], causes: ['Rotator cuff strain or tear', 'Frozen shoulder', 'Dislocation'], see: 'You cannot lift your arm, or the shoulder has slipped out of place.', href: '/treatments/arthroscopic-knee-shoulder-surgery-jodhpur', link: 'Arthroscopy for knee and shoulder' },
  { id: 'back', doctors: ['dr-deepak-shekhawat'], name: 'Lower back', dots: [[150, 268]], causes: ['Muscle strain', 'Slipped disc', 'Narrowing around the nerves'], see: 'Pain runs down your leg. Go to emergency for leg weakness or loss of bladder or bowel control.', href: '/guides/slipped-disc-when-is-surgery-needed', link: 'Slipped disc guide' },
  { id: 'hip', doctors: ['dr-kamlesh-malviya', 'dr-rajnish-sharma'], name: 'Hip', dots: [[113, 322], [187, 322]], causes: ['Arthritis', 'Loss of blood supply to the hip bone', 'Fracture after a fall'], see: 'Groin pain makes walking hard. After a fall, do not stand on it: go to emergency.', href: '/treatments/hip-replacement', link: 'Hip replacement' },
  { id: 'hand', doctors: [], name: 'Wrist and hand', dots: [[52, 330], [248, 330]], causes: ['Fracture after a fall', 'Sprain', 'A pinched nerve at the wrist'], see: 'There is swelling, a changed shape or numb fingers after an injury.', href: '/treatments/complex-fracture-surgery-jodhpur', link: 'Fracture care' },
  { id: 'knee', doctors: ['dr-kamlesh-malviya', 'dr-rajnish-sharma'], name: 'Knee', dots: [[118, 458], [182, 458]], causes: ['Arthritis', 'Ligament injury', 'Meniscus (cushion) tear'], see: 'The knee swells, locks or gives way, or pain disturbs your sleep.', href: '/guides/knee-pain-when-to-see-a-doctor', link: 'Knee pain guide' },
  { id: 'ankle', doctors: [], name: 'Foot and ankle', dots: [[120, 592], [180, 592]], causes: ['Sprain', 'Fracture', 'Heel pain'], see: 'You cannot take four steps after an injury.', href: '/treatments/foot-ankle-surgery-jodhpur', link: 'Foot and ankle care' },
]
