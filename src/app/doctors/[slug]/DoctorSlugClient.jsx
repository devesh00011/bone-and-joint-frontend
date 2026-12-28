'use client'
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { useSelector } from "react-redux";
import DoctorNotFound from "./DoctorNotFound";
import Loading from "@/app/common/Loading";
import BookAppointMentModel from "@/app/common/BookAppointMentModel";
import React from 'react'
import { MobileNumber } from "@/app/WebSensitives/ContactSensitives";

// Treatments on a doctor's page that have their own page.
const TREATMENT_LINKS = {
    'Microscopic Spine Surgery': 'microscopic-spine-surgery-jodhpur',
    'Arthroscopic Knee Surgery': 'arthroscopic-knee-shoulder-surgery-jodhpur',
    'Arthroscopic Shoulder Surgery': 'arthroscopic-knee-shoulder-surgery-jodhpur',
    'ACL Reconstruction': 'acl-surgery',
    'Knee Replacement Surgery': 'knee-replacement',
    'Hip Replacement Surgery': 'hip-replacement',
    'Robotic Joint Replacement Surgery': 'robotic-joint-replacement-surgery',
    'Complex Fracture Surgery': 'complex-fracture-surgery-jodhpur',
}

export default function DoctorSlugClient() {
    const { slug } = useParams();

    const allDoctors = useSelector((state) => state.doctor);

    const specificDocData = allDoctors.filter((item) => item.slug == slug)[0]

    // console.log('specificDocData', specificDocData)

    const [appointmentModel, setAppointmentModel] = useState(false)


    if (!allDoctors.length) return <Loading />

    if (!specificDocData) {
        return <DoctorNotFound />
    }

    const { name, post_name, primary_specialization, experience_year, phone_number, email, profile_image, short_description, full_bio, other_services, meta_title, meta_description } = specificDocData

    return (
        <>
            <BookAppointMentModel
                appointmentModel={appointmentModel}
                setAppointmentModel={setAppointmentModel}
            />
            {appointmentModel
                &&
                <div onClick={() => setAppointmentModel(false)} className='fixed top-0 left-0 bg-black/90 z-50 w-full h-screen'></div>
            }

            <div className=" text-white">

                {/* Hero Section */}
                <section className="w-full pb-5 bg-[#00205B]">
                    <div className="max-w-[1320] mx-auto px-6 py-12">
                        {/* Breadcrumb */}
                        <p className="text-md text-gray-300 mb-10">
                            <Link href={'/'}><span className="hover:text-[#FFB81C] cursor-pointer transition">
                                Home
                            </span></Link>
                            {" > "}
                            <Link href={`/doctors`}><span className="hover:text-[#FFB81C] cursor-pointer transition">
                                Doctors
                            </span></Link>
                            {" > "}
                            <span className="text-white font-semibold">
                                {name}
                            </span>
                        </p>
                        <div className="grid md:grid-cols-2 gap-12 items-center p-3">

                            {/* Doctor Image */}
                            <div className="relative">
                                <div className="absolute -top-6 -left-6 w-full h-full border-4 border-[#0077C8] rounded-2xl"></div>
                                <Image
                                    priority src={profile_image}
                                    alt={name}
                                    width={400}
                                    height={400}
                                    className="rounded-2xl shadow-2xl relative z-10 w-full lg:h-[600] sm:h-[500] h-[300] object-cover"
                                />
                            </div>

                            {/* Doctor Info */}
                            <div>
                                <h1 className="lg:text-5xl text-4xl font-bold mb-4 leading-tight">
                                    {name}
                                </h1>

                                <p className="text-[#FFB81C] text-xl font-semibold mb-4">
                                    {short_description}
                                </p>

                                <p className="text-[#FFB81C] text-xl font-semibold mb-4">
                                    {primary_specialization}
                                </p>

                                <div className="flex items-center gap-3 mb-6">
                                    <span className="bg-white text-[#00205B] px-4 py-2 rounded-full text-sm font-semibold">
                                        {post_name} · {experience_year} Years Experience
                                    </span>
                                </div>

                                <p className="text-gray-300 whitespace-pre-line leading-relaxed mb-8">
                                    {full_bio}
                                </p>

                                <div className="flex flex-wrap gap-4">
                                    <button onClick={() => setAppointmentModel(true)} className="bg-linear-to-r from-[#0077C8] to-[#005FA3] px-8 py-4 rounded-full font-semibold hover:bg-[#005FA3] transition shadow-lg">
                                        Book Appointment
                                    </button>

                                    <Link href={`tel:${MobileNumber}`}><button className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-[#00205B] transition">
                                        Contact Now
                                    </button></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>




                {/* Services Section */}
                <section className="bg-white py-20">
                    <div className="max-w-[1320] mx-auto px-6">
                        <h2 className="text-4xl font-bold text-center text-gray-800  mb-12">
                            Treatments Offered by <span className="text-[#005FA3]">{name}</span>
                        </h2>

                        <div className="grid md:grid-cols-4 gap-6">
                            {other_services?.map((item, index) => {
                                const page = TREATMENT_LINKS[item?.trim()]
                                const card = "block bg-white border-2 border-gray-300 shadow-lg text-[#00205B] rounded-2xl p-6 text-center"
                                return page
                                    ? <Link key={index} href={`/treatments/${page}`} className={`${card} hover:border-transparent hover:bg-[#0077C8] hover:text-white transition`}>{item}</Link>
                                    : <div key={index} className={card}>{item}</div>
                            })}

                        </div>
                    </div>
                </section>


                {/* CTA Section */}
                <section className="bg-linear-to-r from-[#00205B] to-[#001640] py-16 border-b-4 border-[#FFB81C] text-center">
                    <div className="max-w-[900] mx-auto px-6">
                        <h2 className="text-4xl font-bold mb-6 text-white">
                            Ready to Book Your Appointment?
                        </h2>

                        <p className="text-white mb-8">
                            OPD: Monday to Saturday, 11:00 AM – 2:00 PM.
                        </p>

                        <button onClick={() => setAppointmentModel(true)} className="bg-white text-[#00205B] px-10 py-4 rounded-full font-semibold hover:bg-gray-200 transition shadow-xl">
                            Schedule Appointment
                        </button>
                    </div>
                </section>

            </div>
        </>
    )
}
