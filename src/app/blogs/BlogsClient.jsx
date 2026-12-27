'use client'
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import { MobileNumber } from '../WebSensitives/ContactSensitives'
import AppointmentButton from '../_seo/components/AppointmentButton'

// The list arrives from the server, so the articles are already in the page source.
export default function BlogsClient({ blogs = [], categories = [] }) {
    const [selectedCategory, setSelectedCategory] = useState('all')
    const shown = selectedCategory === 'all' ? blogs : blogs.filter((b) => b.blog_category_id === selectedCategory)

    return (
        <div className='w-full h-full'>

            {/* category wise blog section */}
            <section className='w-full h-full bg-white'>
                <div className='max-w-330 mx-auto lg:px-6 px-3 lg:py-10 py-6'>
                    <h1 className='text-3xl md:text-4xl font-bold text-gray-800'>Bone and Joint Health Articles</h1>
                    <p className='mt-3 mb-8 text-gray-600 max-w-2xl'>
                        Articles from Bone &amp; Joint Hospital, Jodhpur. You can also read our <Link href='/guides' className='text-[#0077C8] font-semibold underline underline-offset-4'>patient guides</Link>.
                    </p>
                    <div className='grid lg:grid-cols-[30%_auto] grid-cols-1 gap-10'>
                        <div>
                            <div className='p-5 rounded-2xl mb-6 bg-white h-fit shadow-xl border-2 border-gray-300'>
                                <h2 className='relative text-2xl font-semibold text-gray-800 mb-5'>Categories
                                    <div className='absolute top-full left-0 w-12 h-1 rounded-full bg-[#0077C8]'></div>
                                </h2>

                                <button onClick={() => setSelectedCategory('all')} className={`
                                     ${selectedCategory == 'all' ? 'bg-[#0077C8] text-white border-transparent' : 'bg-white text-bg-[#0077C8] '}
                                     hover:bg-[#0077C8] hover:text-white  rounded-full cursor-pointer border-2 border-gray-200 hover:scale-[1.1] duration-100 px-4 py-1 hover:border-transparent border-bg-[#0077C8] m-2`}>All</button>

                                {categories.length == 0 ?
                                        <p className='text-center text-gray-700'>No Categories Found</p>
                                        :
                                        categories.map((item, index) => {
                                            return (
                                                <button onClick={() => setSelectedCategory(item.id)} key={index} className={`${selectedCategory == item.id ? 'bg-[#0077C8] text-white border-transparent' : 'bg-white text-bg-[#0077C8] '} rounded-full cursor-pointer hover:bg-[#0077C8] hover:text-white duration-100 border-2 border-gray-200 px-4 py-1 shadow-md hover:scale-[1.1] hover:border-transparent border-bg-[#0077C8] m-2.5`}>{item.category_name}</button>
                                            )
                                        })
                                }

                            </div>

                            <div className='w-full h-fit px-5 py-7 bg-white shadow-2xl border-2 border-gray-300 rounded-2xl '>

                                <h2 className='text-xl font-bold text-[#00205B]'>
                                    Ready to Book an Appointment?
                                </h2>

                                <p className='text-gray-600 mt-1'>
                                    Consult an orthopaedic surgeon at our hospital.
                                    Choose your preferred time and connect instantly for better healthcare.
                                </p>

                                {/* Features */}
                                <ul className='text-sm text-gray-700 mt-3 space-y-1'>
                                    <li>✔ Instant appointment booking</li>
                                    <li>✔ Certified & experienced doctors</li>
                                    <li>✔ Quick response & support</li>
                                </ul>

                                {/* Buttons */}
                                <div className='flex flex-wrap items-center w-full my-4 gap-3'>
                                    <AppointmentButton label='Book Now' />
                                    <a href={`tel:${MobileNumber}`} className='min-h-12 px-6 py-3 rounded-full border-2 border-[#0077C8] text-[#00205B] font-semibold'>Call Now</a>
                                </div>

                                {/* Extra info */}
                                <p className='text-xs text-gray-500 text-center'>
                                    OPD: Mon to Sat, 11:00 AM – 2:00 PM
                                </p>

                            </div>


                        </div>

                        <div className='grid sm:grid-cols-2 gap-10'>
                            {

                                    shown.length == 0 ?
                                        <div className="flex flex-col items-center justify-center w-full h-[300] text-center border-2 border-dashed border-gray-300 rounded-2xl bg-gray-50 p-6">

                                            {/* Icon */}
                                            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-[#0077C8]/10 mb-4">
                                                <span className="text-3xl">📭</span>
                                            </div>

                                            {/* Heading */}
                                            <h2 className="text-2xl font-semibold text-gray-800">
                                                No Blogs Found
                                            </h2>

                                            {/* Description */}
                                            <p className="text-gray-500 mt-2 max-w-md">
                                                There are currently no blogs available in this category.
                                                Try selecting a different category or check back later.
                                            </p>

                                            {/* Button */}
                                            <button
                                                onClick={() => setSelectedCategory('all')}
                                                className="mt-5 px-5 py-2 bg-[#0077C8] cursor-pointer text-white rounded-full hover:brightness-90 duration-200"
                                            >
                                                View All Blogs
                                            </button>

                                        </div>
                                        :
                                        shown.map((item, index) => {
                                            return (
                                                <Link key={index} href={`/blogs/category/${item.blog_slug}`}><div key={index} className='group border-2 cursor-pointer bg-white border-gray-200 hover:shadow-lg shadow-md rounded-2xl'>
                                                    <div className='w-full h-[190] relative overflow-hidden'>
                                                        <Image alt={item.blog_title} sizes='(min-width: 640px) 40vw, 100vw' fill src={item.blog_image} className='w-full h-full group-hover:scale-[1.1] duration-300  rounded-t-xl object-cover absolute left-0 top-0' />
                                                    </div>
                                                    <div className='p-5'>
                                                        <h2 className='text-xl font-semibold group-hover:text-[#0077C8] duration-300'>{item.blog_title}</h2>
                                                        <p className='border-b-2 border-gray-200 pb-1.5 line-clamp-2 group-hover:text-[#0077C8] duration-300'>{item.blog_full_description}</p>
                                                        <p className='mt-1.5 text-gray-800 font-semibold'>By {item.blog_author_name}</p>
                                                        <p className='text-gray-800'>{item.blog_read_time} min read</p>
                                                    </div>
                                                </div></Link>
                                            )
                                        })

                            }
                        </div>
                    </div>

                </div>
            </section>
        </div>
    )
}
