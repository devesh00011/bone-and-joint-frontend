'use client'
import React from 'react'
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";

export default function DoctorClient() {

    const allDoctors = useSelector((state) => state.doctor);

    return (
        <div className="min-h-screen bg-white py-8 text-white">
            <div className="max-w-[1320] mx-auto lg:px-6 px-3">

                {/* Heading */}
                <div className="text-center lg:mb-14 mb-8">
                    <h1 className="text-5xl text-gray-800 font-bold mb-4">
                        Orthopaedic Doctors in Jodhpur
                    </h1>
                    <p className="text-gray-800">
                        The surgeons at Bone &amp; Joint Hospital and the problems they treat.
                    </p>
                </div>

                {/* Table */}
                <div className="overflow-x-auto bg-white rounded shadow-2xl">
                    <table className="w-full text-left text-[#00205B]">

                        {/* Table Head */}
                        <thead className="bg-[#00205B] text-white">
                            <tr className=''>
                                <th className="px-10 py-4">Doctor</th>
<th className="px-10 py-4 hidden md:table-cell">
  Specialization
</th>                                <th className="px-10 py-4 hidden md:table-cell">About</th>
                                <th className="px-10 py-4 text-center">Profile</th>
                            </tr>
                        </thead>

                        {/* Table Body */}
                        <tbody>
                            {allDoctors.map((item, index) => (
                                <tr
                                    key={index}
                                    className="border-b border-gray-200 hover:bg-gray-50 transition"
                                >
                                    {/* Doctor Info + Image */}
                                    <td className="px-10  py-5">
                                        <div className="flex items-center gap-4">
                                            <Image
                                                src={item.profile_image}
                                                alt={item.name}
                                                width={56}
                                                height={56}
                                                className="w-14 h-14 rounded-full object-cover"
                                            />
                                            <span className="lg:font-bold font-normal text-[#0077C8]">
                                                {item.name}
                                            </span>
                                        </div>
                                    </td>

                                    {/* Specialization */}
                                    <td className=" px-10 py-6 hidden md:table-cell">
                                        {item.primary_specialization}
                                    </td>

                                    {/* Description */}
                                    <td className=" px-10 py-6 hidden md:table-cell text-sm text-gray-600">
                                        {item.short_description}
                                    </td>

                                    {/* View Button */}
                                    <td className="px-10 py-6 text-center">
                                        <Link
                                            href={`/doctors/${item.slug}`}
                                            className="bg-[#0077C8] text-white px-5 py-2 rounded-lg font-semibold hover:bg-[#005FA3] transition"
                                        >
                                            View
                                        </Link>
                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>

            </div>
        </div>
    );
}
