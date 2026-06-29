import React from 'react';
import { FaSearchPlus, FaShieldAlt, FaBolt, FaUserCheck } from 'react-icons/fa';

function Features() {
  const featuresList = [
    {
      icon: <FaSearchPlus className="h-6 w-6 text-blue-600" />,
      title: 'Early Risk Detection',
      description: 'Identify potential health issues before they become serious using advanced predictive modeling.',
      bgColor: 'bg-blue-50',
      iconColor: 'bg-blue-100',
    },
    {
      icon: <FaShieldAlt className="h-6 w-6 text-cyan-600" />,
      title: 'Secure Medical Reports',
      description: 'Your health data is safe with us. We use end-to-end encryption to store and process your records.',
      bgColor: 'bg-cyan-50',
      iconColor: 'bg-cyan-100',
    },
    {
      icon: <FaBolt className="h-6 w-6 text-yellow-600" />,
      title: 'Fast Health Analysis',
      description: 'Get your health risk assessment report in under 2 minutes with clean visualizations.',
      bgColor: 'bg-yellow-50',
      iconColor: 'bg-yellow-100',
    },
    {
      icon: <FaUserCheck className="h-6 w-6 text-green-600" />,
      title: 'User Friendly',
      description: 'No medical jargon. Clean, easy-to-understand metrics designed for everyone.',
      bgColor: 'bg-green-50',
      iconColor: 'bg-green-100',
    },
  ];

  return (
    <section id="features" className="py-20 bg-slate-50 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
            Engineered for Better Health Outcomes
          </h2>
          <div className="h-1.5 w-20 bg-blue-600 mx-auto rounded-full" />
          <p className="text-lg text-slate-600 leading-relaxed">
            MedPredict combines cutting-edge clinical benchmarks with seamless design to help you monitor your health profiles effectively.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-16">
          {featuresList.map((feature, idx) => (
            <div
              key={idx}
              className="relative p-8 rounded-3xl bg-white border border-slate-100 hover:border-blue-100 shadow-sm hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 group flex flex-col items-center text-center"
            >
              {/* Decorative Circle Icon background */}
              <div className={`p-4 rounded-2xl mb-6 ${feature.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
