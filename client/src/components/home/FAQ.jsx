import React, { useState } from 'react';
import { FaChevronDown, FaQuestionCircle } from 'react-icons/fa';

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: 'What is MedPredict and how does it predict health risks?',
      answer: 'MedPredict is a digital screening platform that analyzes your physiological metrics (such as age, blood pressure, cholesterol, lifestyle factors) using statistical data models to estimate risk levels for common health complications.',
    },
    {
      question: 'Is my personal health data secure on MedPredict?',
      answer: 'Yes, data confidentiality is our priority. We employ end-to-end encryption for all inputs and generated records, ensuring your parameters are fully protected and never shared with third parties.',
    },
    {
      question: 'Can MedPredict replace an official doctor diagnosis?',
      answer: 'No, MedPredict is an educational early-screening tool designed to highlight risk indicators. It is not a diagnostic tool or a replacement for professional clinical advice. Always consult a healthcare provider for diagnosis and treatment.',
    },
    {
      question: 'How long does the health assessment test take to complete?',
      answer: 'The health test is quick and streamlined, taking approximately 2 minutes. Simply input your metrics to receive an instant risk level assessment.',
    },
    {
      question: 'Can I download and print my risk prediction report?',
      answer: 'Absolutely. Once a health test is complete, you can download a comprehensive, printer-friendly PDF report that details your inputs, risk calculations, and next steps to share with your physician.',
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            Questions?
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="h-1.5 w-20 bg-blue-600 mx-auto rounded-full" />
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-blue-200 bg-gradient-to-r from-blue-50/30 to-cyan-50/20 shadow-md'
                    : 'border-slate-100 bg-white hover:border-slate-200 hover:shadow-sm'
                }`}
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex justify-between items-center p-6 text-left focus:outline-none cursor-pointer"
                >
                  <div className="flex items-center space-x-3.5 pr-4">
                    <FaQuestionCircle className={`h-5 w-5 flex-shrink-0 transition-colors duration-200 ${isOpen ? 'text-blue-600' : 'text-slate-400'}`} />
                    <span className="font-bold text-slate-900 text-base sm:text-lg">
                      {faq.question}
                    </span>
                  </div>
                  <FaChevronDown
                    className={`h-4 w-4 text-slate-500 transform transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>

                {/* Animated collapse content */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-60 border-t border-blue-100/50' : 'max-h-0'
                  }`}
                >
                  <div className="p-6 text-sm sm:text-base text-slate-600 leading-relaxed bg-white/70">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

export default FAQ;
