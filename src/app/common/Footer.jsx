'use client'
import React, { useState } from 'react'
import Link from "next/link";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaVoicemail } from "react-icons/fa";
import Image from 'next/image';
import BookAppointMentModel from './BookAppointMentModel';
import { useSelector } from 'react-redux';
import { MobileNumber, TelePhoneNumber } from '../WebSensitives/ContactSensitives';
import { CiMail } from 'react-icons/ci';
import { FIXED_PAGES, HELP_LINKS } from '../_seo/content/pages';

export default function Footer() {
    const servicesData = useSelector((store) => store.service)
    const doctorsData = useSelector((store) => store.doctor)
    return (
        <footer className="bg-[#00205B] text-gray-300 lg:px-6 px-4">

            <BookAppointMentModel />

            {/* TOP FOOTER */}
            <div className="max-w-330 mx-auto  py-16 max-sm:py-9">
                <div className="grid items-start grid-cols-2 md:grid-cols-2 lg:grid-cols-5 justify-between gap-8 max-md:gap-x-5 max-md:gap-y-7">

                    {/* BRAND */}
                    <div className="max-md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 font-bold text-white">
                            <Image
                                src="/logo-white.PNG"
                                alt="Hospital Logo"
                                width={60}
                                height={60}
                                className="object-cover rounded-full"
                                priority
                            />
                            <p className="text-lg font-extrabold text-white">
                                Bone and Joint Hospital
                            </p>
                        </Link>
                        <p className="mt-3 max-sm:mt-1 text-sm leading-relaxed text-gray-400">
                            Orthopaedic, spine and trauma care on Pal Road, Jodhpur.
                        </p>

                        <p className="mt-4 max-sm:mt-1 text-sm text-gray-400">
                            Orthopaedic Hospital in Jodhpur
                        </p>
                    </div>

                    {/* QUICK LINKS */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4 max-sm:mb-2">
                            Quick Links
                        </h4>
                        <ul className="space-y-3 max-md:space-y-1 text-sm max-md:[&_a]:inline-block max-md:[&_a]:py-1">
                            <li>
                                <Link href="/" className="hover:text-[#FFB81C] duration-200">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link href="/doctors" className="hover:text-[#FFB81C] duration-200">
                                    Doctors
                                </Link>
                            </li>
                            <li>
                                <Link href="/treatments" className="hover:text-[#FFB81C] duration-200">
                                    Our Treatments
                                </Link>
                            </li>
                            <li>
                                <Link href="/about" className="hover:text-[#FFB81C] duration-200">
                                    About Us
                                </Link>
                            </li>

                            <li>
                                <Link href="/blogs" className="hover:text-[#FFB81C] duration-200">
                                    Blogs
                                </Link>
                            </li>

                            <li>
                                <Link href="/contact-us" className="hover:text-[#FFB81C] duration-200">
                                    Contact Us
                                </Link>
                            </li>
                            {HELP_LINKS.map(({ href, name }) => (
                                <li key={href}>
                                    <Link href={href} className="hover:text-[#FFB81C] duration-200">{name}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* SERVICES */}
                    <div>
                        <h4 className="text-lg font-semibold text-white mb-4 max-sm:mb-2">
                            Our Doctors
                        </h4>
                        <ul className="space-y-3 max-md:space-y-1 text-sm text-gray-300">
                            {doctorsData.map((item, index) => {
                                return (
                                    <Link key={index} className='' href={`/doctors/${item.slug}`}><li className='cursor-pointer py-1 hover:text-[#FFB81C] duration-100'>{item.name}</li></Link>
                                )
                            })}
                        </ul>
                    </div>

                    {/* SERVICES */}
                    <div className="max-md:col-span-2">
                        <h4 className="text-lg font-semibold text-white mb-4 max-sm:mb-2">
                            Our Treatments
                        </h4>
                        <ul className="space-y-3 max-md:space-y-0 max-md:columns-2 max-md:gap-5 max-md:[&_li]:break-inside-avoid text-sm text-gray-300">
                            {FIXED_PAGES.map(({ slug, name }) => (
                                <Link key={slug} href={`/treatments/${slug}`}><li className='cursor-pointer py-1 hover:text-[#FFB81C] duration-100'>{name}</li></Link>
                            ))}
                            {servicesData.map((item, index) => {
                                return (
                                    <Link key={index} className='' href={`/treatments/${item.service_slug}`}><li className='cursor-pointer py-1 hover:text-[#FFB81C] duration-100'>{item.service_name}</li></Link>
                                )
                            })}
                        </ul>
                    </div>

                    {/* CONTACT */}
                    <div className="max-md:col-span-2">
                        <h4 className="text-lg font-semibold text-white mb-4 max-sm:mb-2">
                            Contact Information
                        </h4>

                        <div className="space-y-4 max-sm:space-y-2.5 text-sm ">
                            <Link href={`https://www.google.com/maps/place/BONE+AND+JOINT+HOSPITAL+AND+RESEARCH+CENTRE/@26.2501936,72.9763682,17z/data=!3m1!4b1!4m6!3m5!1s0x39418f94213c7c3d:0xc6dbd348d6596fc7!8m2!3d26.2501888!4d72.9789431!16s%2Fg%2F11yv0v5krv?entry=tts&g_ep=EgoyMDI2MDQxNS4wIPu8ASoASAFQAw%3D%3D&skid=96367be6-b1d8-4554-a3e7-a159b6177d48`}><p className="flex items-start gap-3 mt-3 hover:text-[#FFB81C] duration-100">
                                <FaMapMarkerAlt className="text-[#FFB81C] text-md mt-1" />
                                <span>
                                    15 Keshav Nagar, Opposite Samrat Ashok Udhyan, Pal Road, Jodhpur, Rajasthan
                                </span>
                            </p></Link>

                            <p className="flex items-center gap-3 mt-3">
                                <FaPhoneAlt className="text-[#FFB81C]" />
                                <Link href={`tel:${MobileNumber}`}><span className='hover:text-[#FFB81C] duration-100' >{MobileNumber}</span></Link>
                            </p>

                            <p className="flex items-center gap-3">
                                <FaPhoneAlt className="text-[#FFB81C]" />
                                <Link href={`tel:${TelePhoneNumber}`}><span className='hover:text-[#FFB81C] duration-100' >{TelePhoneNumber}</span></Link>
                            </p>

                            <p className="flex items-center gap-3 mt-3">
                                <CiMail className="text-[#FFB81C]" />
                                <span>Bonenjoint@gmail.com</span>
                            </p>

                            <p className="text-sm text-white">
                                🕒 OPD: Mon-Sat (11:00 AM - 2:00 PM)
                            </p>

                            <p className="text-sm text-red-100 font-semibold">
                                🚑 24 / 7 Emergency Services Available
                            </p>
                        </div>
                    </div>

                </div>
            </div >

            {/* BOTTOM FOOTER */}
            < div className="border-t border-white/10" >
                <div className="max-w-330 mx-auto px-4 pb-10 pt-5 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400 gap-3">
                    <p>
                        © {new Date().getFullYear()} Bone and Joint Hospital. All Rights Reserved.
                    </p>


                    <Link target='_blank' className='hover:text-blue-500 duration-200 lg:pb-0 pb-10 text-md text-white' href={'https://ripplemedia.co.in/'} ><p>
                        Website Design & Marketing by Ripple Media
                    </p></Link>
                </div>
            </div >
        </footer >
    );
}
