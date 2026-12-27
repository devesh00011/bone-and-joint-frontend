// Cards for the hospital's robotic and guidance systems. Details and photos: content/robotic.js.
import Image from 'next/image'
import { DRAFTS } from '../content/hospitalPhotos'
import { MACHINES } from '../content/robotic'

export const machinesFor = (joint) => MACHINES.filter((m) => (m.confirmed || DRAFTS) && (!joint || m.joint === joint))

export default function MachineCards({ machines }) {
  return (
    <div className={`grid gap-8 md:grid-cols-2 ${machines.length === 3 ? 'lg:grid-cols-3' : ''} ${machines.length === 1 ? 'max-w-5xl' : ''}`}>
      {machines.map((m) => (
        <article key={m.name} className={`rounded-xl overflow-hidden bg-[#F2F7FC] border border-[#D9E7F3] ${machines.length === 1 ? 'md:col-span-2 md:grid md:grid-cols-2 md:items-center' : ''}`}>
          {m.photo ? (
            <div className="relative aspect-4/3 bg-white">
              <Image src={m.photo.src} alt={m.photo.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
            </div>
          ) : DRAFTS && (
            <div className="flex aspect-4/3 items-end bg-[#E6F1FA] p-6 text-[#00205B] border-2 border-dashed border-[#0077C8]/50 rounded-t-xl">
              <p><span className="block text-sm">Photo needed</span><strong>Your own photo of {m.name}, or one the company allows in writing</strong></p>
            </div>
          )}
          <div className="p-6">
            <h3 className="text-2xl font-bold text-[#00205B]">{m.name}</h3>
            <p className="mt-1 font-medium text-[#0077C8]">{m.maker} · {m.use}</p>
            <p className="mt-3 text-gray-600 leading-relaxed">{m.text}</p>
            {!m.confirmed && <p className="mt-4 text-sm font-semibold text-[#00205B]">Draft: hidden on the live website until the hospital confirms this machine.</p>}
          </div>
        </article>
      ))}
    </div>
  )
}
