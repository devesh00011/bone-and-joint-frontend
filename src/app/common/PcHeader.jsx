'use client'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import TextSize from '../_seo/components/TextSize'
import { GALLERY_READY } from '../_seo/content/hospitalPhotos'

export default function PcHeader({ appointmentModel, setAppointmentModel }) {
    return (
        <div className="hidden xl:block">
            <div className="max-w-[1320] mx-auto px-4 min-[1360px]:px-0 py-4 flex items-center justify-between">
                <div className="relative z-40">
                    <Link href="/" className="flex items-center gap-0 font-bold text-white">

                        {/* Logo Container */}
                        <div className="relative w-16 h-16">
                            <Image
                                src="/logo-white.PNG"
                                alt="Hospital Logo"
                                fill
                                className="object-cover rounded-full"
                                priority
                            />
                        </div>

                        <p className="text-[14px] min-[1400px]:text-[16px] whitespace-nowrap font-extrabold text-white">
                            Bone and Joint Hospital <br /> and Research Centre (Jodhpur)                            {/* and  <br /> Research Centre  (Jodhpur) Private Limited */}
                        </p>

                    </Link>
                </div>


                <nav>
                    <ul className="flex items-center gap-[12px] min-[1400px]:gap-[14px] text-white text-[15px] whitespace-nowrap font-medium">
                        {[
                            { name: 'Home', path: '/' },
                            { name: 'About Us', path: '/about' },
                            { name: 'Treatments', path: '/treatments' },
                            { name: 'Robotic Surgery', path: '/robotic-surgery' },
                            { name: 'Doctors', path: '/doctors' },
                            ...(GALLERY_READY ? [{ name: 'Our Hospital', path: '/our-hospital' }] : []),
                            { name: 'Blogs', path: '/blogs' },
                            { name: 'Contact Us', path: '/contact-us' },
                        ].map((item) => (
                            <li key={item.name} className="relative group">
                                <Link href={item.path}>
                                    <span className="py-2 group-hover:text-[#FFB81C] duration-200">
                                        {item.name}
                                    </span>
                                    <span className="absolute left-0 -bottom-2 w-0 h-[2] bg-[#FFB81C] group-hover:w-full transition-all duration-300" />
                                </Link>
                            </li>
                        ))}

                        <li><TextSize className="h-[36px] w-[36px] rounded-full border border-white/50 hover:border-[#FFB81C] hover:text-[#FFB81C] duration-200" /></li>
                        <li
                            onClick={() => setAppointmentModel(true)}
                            className="px-[20px] py-[8px] rounded-full bg-white text-gray-900 text-[14px] font-semibold hover:bg-[#FFB81C] hover:text-white duration-200 cursor-pointer">
                            Book Appointment
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    )
}
