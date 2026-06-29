import React from 'react';
import { FaStethoscope, FaUserShield, FaClock, FaChartLine, FaLightbulb, FaFileDownload } from 'react-icons/fa';

function WhyChooseUs() {
  const benefits = [
    {
      icon: <FaStethoscope className="h-6 w-6 text-blue-600" />,
      title: 'Evidence-Based Analytics',
      description: 'Built on clinical data standards and reputable research guidelines to ensure reliable indications.',
    },
    {
      icon: <FaUserShield className="h-6 w-6 text-blue-600" />,
      title: 'Privacy By Design',
      description: 'Your health record stays strictly confidential. Your reports are stored with strict access controls.',
    },
    {
      icon: <FaClock className="h-6 w-6 text-blue-600" />,
      title: 'On-Demand Evaluation',
      description: 'Skip waiting lists. Log your metrics and get instant health evaluation anytime, anywhere.',
    },
    {
      icon: <FaChartLine className="h-6 w-6 text-blue-600" />,
      title: 'Smart Progress Tracking',
      description: 'Observe key metrics and risk progression trends with clear interactive history logs.',
    },
    {
      icon: <FaLightbulb className="h-6 w-6 text-blue-600" />,
      title: 'Actionable Insights',
      description: 'Provides educational next steps and clear risk categories to help optimize your wellbeing.',
    },
    {
      icon: <FaFileDownload className="h-6 w-6 text-blue-600" />,
      title: 'Exportable Summaries',
      description: 'Instantly download clean PDF summaries designed to facilitate conversations with your GP.',
    },
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-slate-50 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Box */}
          <div className="lg:col-span-4 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-semibold uppercase tracking-wider">
              Why MedPredict?
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Taking Control of Your Health Journey
            </h2>
            <p className="text-slate-600 leading-relaxed">
              We empower individuals by translating complex physiological parameters into transparent, easy-to-understand metrics. By combining speed with clinical integrity, MedPredict simplifies risk screening.
            </p>
            <div className="pt-2">
              <div className="p-6 rounded-3xl bg-blue-600 text-white shadow-xl text-left relative overflow-hidden group">
                <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-10 group-hover:scale-110 transition-transform duration-300">
                  <FaStethoscope className="h-32 w-32" />
                </div>
                <h4 className="font-bold text-lg mb-2">Need immediate assistance?</h4>
                <p className="text-sm text-blue-100 mb-4">Read our comprehensive FAQs or reach out directly via our contact form.</p>
              </div>
            </div>
          </div>

          {/* Right Benefits Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:border-blue-100 flex items-start space-x-4 group"
              >
                <div className="p-3 rounded-2xl bg-blue-50 group-hover:bg-blue-100 transition-colors duration-300 flex-shrink-0">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base mb-1.5">{benefit.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
