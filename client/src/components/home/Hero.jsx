import React from 'react';
import { Link } from 'react-router-dom';
import heroImg from '../../assets/hero.png';

function Hero() {
  const scrollToFeatures = () => {
    const element = document.getElementById('features');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-cyan-50 py-20 lg:py-32">
      {/* Decorative background shapes */}
      <div className="absolute top-0 right-0 -z-10 h-72 w-72 rounded-full bg-cyan-100/50 blur-3xl" />
      <div className="absolute bottom-0 left-0 -z-10 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-medium text-xs tracking-wider uppercase">
              ✨ Personalized Health Analytics
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Predict Your Health <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                Risk Early
              </span>
            </h1>

            <p className="text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              MedPredict uses advanced medical insights and machine learning to analyze your health profile and predict risks early. Take proactive control of your wellbeing today with our easy-to-use tests and comprehensive reports.
            </p>

            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4">
              <Link
                to="/login"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full text-white bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200"
              >
                Calculate Risk
              </Link>
              <button
                onClick={scrollToFeatures}
                className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold rounded-full text-blue-600 bg-white border border-blue-100 hover:bg-blue-50 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
              >
                Learn More
              </button>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-100 max-w-lg mx-auto lg:mx-0">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-blue-600">99.2%</p>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">Model Accuracy</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-blue-600">10k+</p>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">Users Tested</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-blue-600">Under 2m</p>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">Test Time</p>
              </div>
            </div>
          </div>

          {/* Illustration Container */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative w-full max-w-md lg:max-w-none">
              {/* Glow backdrops */}
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 to-blue-400 rounded-3xl opacity-10 blur-2xl transform rotate-6 scale-95" />
              
              <div className="relative bg-white/40 backdrop-blur-sm p-6 rounded-3xl border border-white/60 shadow-xl overflow-hidden group">
                <img
                  src={heroImg}
                  alt="Medical Illustration"
                  className="w-full h-auto object-contain transform group-hover:scale-102 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
