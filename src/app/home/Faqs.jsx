'use client'
import React, { useState, useRef } from 'react'

const faqsData = [
  {
    question: 'Do I need an appointment before visiting the hospital?',
    answer:
      'While walk-in patients are welcome, we recommend booking an appointment in advance to reduce waiting time and ensure consultation with the right specialist.',
  },
  {
    question: 'What conditions are treated at Bone and Joint Hospital?',
    answer:
      'We specialize in joint replacement, knee and hip problems, spine disorders, fractures, trauma care, sports injuries, and arthritis management.',
  },
  {
    question: 'Is emergency and trauma care available 24/7?',
    answer:
      'Yes, our hospital provides 24/7 emergency and trauma Treatments to handle fractures, accidents, and urgent orthopaedic conditions.',
  },
  {
    question: 'Do you provide non-surgical treatment options?',
    answer:
      'Absolutely. We offer both surgical and non-surgical treatments, including physiotherapy, medication, injections, and lifestyle-based management plans.',
  },
  {
    question: 'How can I book an appointment?',
    answer:
      'You can book an appointment through our website, call our hospital directly, or visit the reception desk during working hours.',
  },
]

export default function Faqs() {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <section className="w-full lg:py-24 py-10 max-sm:py-8 bg-[#f8fafc] lg:px-6 px-4">
      <div className="max-w-330 mx-auto">

        {/* HEADER */}
        <div className="text-center lg:mb-16 mb-8 max-sm:mb-5">
          <h2 className="text-4xl max-sm:text-[1.65rem] md:text-5xl font-extrabold text-gray-800">
            Frequently Asked Questions
          </h2>
          <div className="w-16 h-1 bg-[#0077C8] mx-auto mt-4 max-sm:mt-2.5 rounded-full" />
          <p className="mt-5 max-sm:mt-3 text-gray-600 ">
            Clear answers to common questions about our orthopaedic treatments and care
          </p>
        </div>

        {/* FAQ LIST */}
        <div className="max-w-3xl mx-auto space-y-5 max-sm:space-y-2.5">
          {faqsData.map((faq, index) => (
            <FaqItem
              key={index}
              faq={faq}
              isOpen={activeIndex === index}
              onClick={() =>
                setActiveIndex(activeIndex === index ? null : index)
              }
            />
          ))}
        </div>

      </div>
    </section>
  )
}

function FaqItem({ faq, isOpen, onClick }) {
  const contentRef = useRef(null)

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between px-6 py-5 max-sm:px-4 max-sm:py-3 gap-3 max-sm:text-[.95rem]
                   text-left font-semibold text-gray-900"
      >
        {faq.question}
        <span
          className={`text-2xl font-light duration-300 ${isOpen ? 'rotate-45 text-[#0077C8]' : 'text-gray-400'
            }`}
        >
          +
        </span>
      </button>

      {/* Animated Answer */}
      <div
        ref={contentRef}
        style={{
          maxHeight: isOpen ? contentRef.current?.scrollHeight + 'px' : '0px',
        }}
        className="
          overflow-hidden transition-all border-l-2 border-[#0077C8] duration-500 ease-in-out
        "
      >
        <div
          className={`px-6 pb-5 max-sm:px-4 max-sm:pb-4 text-gray-600 text-sm leading-relaxed
            transition-all duration-300 
            ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'}
          `}
        >
          {faq.answer}
        </div>
      </div>
    </div>
  )
}
