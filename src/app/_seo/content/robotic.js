// How robotic-assisted knee replacement works, shown with the drawing in KneeSteps.jsx.
export const KNEE_STEPS = [
  { title: 'Plan', text: 'The worn knee is mapped, using scans or measurements taken in the theatre. The surgeon chooses the implant size and position on a computer model.' },
  { title: 'Track', text: 'Small trackers show the system where the leg is. When the leg moves, the picture on the screen moves with it.' },
  { title: 'Prepare', text: 'The surgeon removes the worn surfaces. The system helps keep each cut inside the planned area.' },
  { title: 'Fit and check', text: 'The implant is fitted. The surgeon bends and straightens the knee to check its balance before closing.' },
]

// photo: put the file in public/our-hospital/ and set { src, alt }. Use the hospital's own photo, or one the maker allows in writing.
// confirmed: false keeps a machine off the live site until the hospital confirms it is installed.
export const MACHINES = [
  {
    name: 'CUVIS Joint', joint: 'knee', maker: 'Meril / Curexo', use: 'Knee replacement', confirmed: true,
    photo: { src: '/our-hospital/cuvis-joint.jpg', alt: 'CUVIS Joint robotic arm with its camera and screen unit' },
    text: 'A robotic arm that prepares the bone from a plan the surgeon has approved. The surgeon supervises and can stop it at any time.',
    source: { label: 'Meril: CUVIS Joint', url: 'https://www.merillife.com/our-products/orthopedics/cuvis-joint' },
  },
  {
    name: 'VELYS', joint: 'knee', maker: 'Johnson & Johnson MedTech', use: 'Knee replacement', confirmed: true,
    photo: { src: '/our-hospital/velys-knee.jpg', alt: 'VELYS robotic-assisted knee system with its camera and screen units' },
    text: 'A robotic-assisted system used during knee replacement. The surgeon guides it and makes every decision.',
    source: { label: 'Johnson & Johnson MedTech: VELYS knee and hip systems', url: 'https://www.jnj.com/media-center/press-releases/johnson-johnson-medtech-unveils-new-joint-reconstruction-solutions-at-2024-aahks-annual-meeting' },
  },
  {
    name: 'VELYS Hip Navigation', joint: 'hip', maker: 'Johnson & Johnson MedTech', use: 'Guidance for hip replacement', confirmed: false,
    photo: { src: '/our-hospital/velys-hip.jpg', alt: 'VELYS Hip Navigation screen showing a sample hip X-ray plan' },
    text: 'Uses X-ray images to help the surgeon check cup position and leg length. It is digital guidance, not a robotic arm.',
    source: { label: 'Johnson & Johnson MedTech: VELYS knee and hip systems', url: 'https://www.jnj.com/media-center/press-releases/johnson-johnson-medtech-unveils-new-joint-reconstruction-solutions-at-2024-aahks-annual-meeting' },
  },
]
