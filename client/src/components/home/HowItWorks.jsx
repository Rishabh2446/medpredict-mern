import React from 'react';
import { FaUserPlus, FaClipboardList, FaHeartbeat, FaFilePdf } from 'react-icons/fa';

function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: <FaUserPlus className="h-6 w-6 text-blue-600" />,
      title: 'Create Account',
      description: 'Sign up in seconds to secure your personal health dashboard and start tracking.',
    },
    {
      number: '02',
      icon: <FaClipboardList className="h-6 w-6 text-blue-600" />,
      title: 'Complete Health Test',
      description: 'Fill in your medical metrics and symptoms in our intuitive online questionnaire.',
    },
    {
      number: '03',
      icon: <FaHeartbeat className="h-6 w-6 text-blue-600" />,
      title: 'Get Risk Prediction',
      description: 'Our engine computes your personalized health risk indicators instantly.',
    },
    {
      number: '04',
      icon: <FaFilePdf className="h-6 w-6 text-blue-600" />,
      title: 'Download PDF Report',
      description: 'Save or print your summary to share with your personal healthcare provider.',
    },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
            How It Works
          </h2>
          <div className="h-1.5 w-20 bg-blue-600 mx-auto rounded-full" />
          <p className="text-lg text-slate-600 leading-relaxed">
            Follow our four straightforward steps to obtain an instantly actionable overview of your health profiles.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-16 z-10">
          {/* Connector Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-4 right-4 h-0.5 bg-gradient-to-r from-blue-100 via-blue-200 to-blue-100 -translate-y-8 -z-10" />

          {steps.map((step, idx) => (
            <div key={idx} className="flex flex-col items-center text-center group">
              {/* Icon / Number Container */}
              <div className="relative mb-6">
                {/* Step Number Badge */}
                <div className="absolute -top-3 -right-3 h-6 w-6 bg-cyan-100 text-cyan-800 text-xs font-bold rounded-full flex items-center justify-center border border-cyan-200 shadow-sm">
                  {step.number}
                </div>
                
                {/* Main Icon Outer Circle */}
                <div className="h-16 w-16 bg-blue-50 group-hover:bg-blue-100 rounded-2xl flex items-center justify-center shadow-md transform group-hover:scale-110 transition-all duration-300 border border-blue-100">
                  {step.icon}
                </div>
              </div>

              {/* Text content */}
              <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed max-w-xs">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
