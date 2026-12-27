'use client'
import { useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { DRAFTS } from '../content/hospitalPhotos'

export default function PhotoGallery({ areas }) {
  const dialog = useRef(null)
  const all = areas.flatMap((a) => a.photos.map((p) => ({ ...p, area: a.name })))
  const [at, setAt] = useState(0)
  const photo = all[at]
  const step = (n) => setAt((i) => (i + n + all.length) % all.length)
  const open = (src) => {
    setAt(all.findIndex((p) => p.src === src))
    dialog.current.showModal()
  }

  return (
    <>
      {areas.map((a, i) => (
        <section key={a.id} aria-labelledby={a.id} className={`px-4 py-12 lg:py-16 ${i % 2 ? 'bg-[#F2F7FC]' : 'bg-white'}`}>
          <div className="max-w-330 mx-auto grid lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] gap-6 lg:gap-12">
            <div>
              <h2 id={a.id} className="scroll-mt-32 text-2xl md:text-3xl font-bold text-[#00205B]">{a.name}</h2>
              <p className="mt-3 text-gray-600">{a.text}</p>
              {a.link && <Link href={a.link.href} className="mt-3 inline-block py-2 font-semibold text-[#0077C8] underline underline-offset-4 hover:no-underline">{a.link.label}</Link>}
            </div>
            <ul className="photo-grid">
              {a.photos.map((p) => (
                <li key={p.src} className={p.whole ? 'photo-whole' : p.tall ? 'row-span-2' : ''}>
                  <button type="button" onClick={() => open(p.src)} aria-label={`Open photo: ${p.caption}`} className="group relative block w-full h-full overflow-hidden rounded-xl cursor-zoom-in focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-[#0077C8]">
                    <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 60vw, 100vw" style={{ objectPosition: p.pos }} className="object-cover motion-safe:transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#00205B]/90 to-transparent px-5 pt-12 pb-4 text-left text-white font-medium">{p.caption}</span>
                  </button>
                </li>
              ))}
              {DRAFTS && a.needed.map((n) => (
                <li key={n} className="flex items-end rounded-xl border-2 border-dashed border-[#0077C8]/50 bg-[#E6F1FA] p-5 text-[#00205B]">
                  <span><span className="block text-sm">Photo needed</span><span className="font-semibold">{n}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}

      <dialog
        ref={dialog}
        aria-label="Hospital photo"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
        className="photo-dialog m-auto w-[min(1200px,94vw)] rounded-xl bg-[#00205B] text-white overflow-hidden"
      >
        {photo && (
          <>
            <div className="relative h-[70vh]"><Image src={photo.src} alt={photo.alt} fill sizes="94vw" className="object-contain" /></div>
            <div className="flex flex-wrap items-center justify-between gap-3 p-4">
              <p><strong>{photo.area}</strong><br />{photo.caption}</p>
              <div className="flex gap-2">
                {all.length > 1 && <button type="button" onClick={() => step(-1)} className="min-h-11 px-5 rounded-full border border-white cursor-pointer hover:bg-white hover:text-[#00205B]">Previous</button>}
                {all.length > 1 && <button type="button" onClick={() => step(1)} className="min-h-11 px-5 rounded-full border border-white cursor-pointer hover:bg-white hover:text-[#00205B]">Next</button>}
                <button type="button" onClick={() => dialog.current.close()} className="min-h-11 px-5 rounded-full bg-white text-[#00205B] font-semibold cursor-pointer">Close</button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  )
}
