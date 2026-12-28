'use client'
import React from 'react'
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";
import { FIXED_PAGES } from "../_seo/content/pages";

export default function ServiceClient() {
    const servicesData = useSelector((store) => store.service)

    return (
        <div className="min-h-screen shadow-2xl bg-[#00205B] py-16">

            <div className="max-w-[1320] mx-auto 2xl:px-0 px-4">
                {/* Heading */}
                <div className="mb-14">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 relative">
                        Orthopaedic Treatments in Jodhpur

                        <div className="absolute left-0 top-full mt-3 w-[80] h-1 rounded-full bg-white"></div>
                    </h1>
                    <p className="text-white mt-8">
                        Joint replacement, spine, sports injury and fracture care at Bone &amp; Joint Hospital.
                    </p>
                </div>

                {/* Joint replacement guides */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">
                    {FIXED_PAGES.map(({ slug, name, text }) => (
                        <Link key={slug} href={`/treatments/${slug}`} className="rounded-lg border border-white/30 p-5 text-white hover:bg-white/10 duration-200">
                            <h2 className="text-xl font-bold">{name}</h2>
                            <p className="mt-2 text-sm text-gray-200">{text}</p>
                        </Link>
                    ))}
                </div>

                {/* Services Grid */}
                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-10">
                    {servicesData.map((service, index) => (
                        <div
                            key={index}
                            className="bg-white/85 hover:bg-white rounded-lg p-6 shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer border border-gray-100 hover:-translate-y-4"
                        >
                            <Image src={service.service_image} alt={service.service_name} width={640} height={360} sizes="(min-width: 768px) 33vw, 100vw" className="rounded-xl hover:brightness-105 object-cover h-[180] w-full mb-3" />
                            <h2 className="mb-4 text-xl text-[#0077C8] font-bold">
                                <Link href={`/treatments/${service.service_slug}`}>{service.service_name}</Link>
                            </h2>

                            <p className="text-md text-gray-800 line-clamp-2 mb-2">
                                {service.short_description}
                            </p>

                            {/* <p className="text-sm text-gray-500">
                                {service.full_details}
                            </p> */}

                            <Link href={`/treatments/${service.service_slug}`}><button className="mt-4 text-md font-medium bg-[#0077C8]  hover:bg-blue-600 text-white  px-3 py-1.5 cursor-pointer hover:rounded-3xl duration-300">
                                View Details →
                            </button></Link>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}
