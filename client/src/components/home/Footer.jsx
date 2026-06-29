import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeartbeat, FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';

function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
          
          {/* Logo and Brand Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center space-x-2 text-blue-400">
              <FaHeartbeat className="h-8 w-8" />
              <span className="font-bold text-xl tracking-tight text-white">
                Med<span className="text-blue-400">Predict</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              MedPredict uses clinical screening templates and computational algorithms to help users understand their health metrics. Take control of your early health indicators today.
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4">
              <a href="#" className="p-2.5 rounded-full bg-slate-800 hover:bg-blue-600 hover:text-white transition-all text-slate-400">
                <FaTwitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-slate-800 hover:bg-blue-600 hover:text-white transition-all text-slate-400">
                <FaLinkedin className="h-4 w-4" />
              </a>
              <a href="#" className="p-2.5 rounded-full bg-slate-800 hover:bg-blue-600 hover:text-white transition-all text-slate-400">
                <FaGithub className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-slate-400"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('why-choose-us')}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-slate-400"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('features')}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-slate-400"
                >
                  Features
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('faq')}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-slate-400"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="hover:text-blue-400 transition-colors cursor-pointer text-slate-400"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Tools & Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Legal & Info</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/login" className="hover:text-blue-400 transition-colors text-slate-400">
                  Calculate Risk Tool
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors text-slate-400">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors text-slate-400">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-blue-400 transition-colors text-slate-400">
                  Medical Disclaimer
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4 text-sm">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Contact Details</h4>
            <ul className="space-y-3.5">
              <li className="flex items-start space-x-3 text-slate-400">
                <FaMapMarkerAlt className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>Suite 400, Medical Center Building, NY</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-400">
                <FaPhoneAlt className="h-4 w-4 text-blue-400 flex-shrink-0" />
                <span>+1 (555) 019-2834</span>
              </li>
              <li className="flex items-center space-x-3 text-slate-400">
                <FaEnvelope className="h-4 w-4 text-blue-400 flex-shrink-0" />
                <span>support@medpredict.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Disclaimer / Border */}
        <div className="border-t border-slate-800 pt-8 mt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p className="mb-4 md:mb-0 text-center md:text-left">
            &copy; {currentYear} MedPredict. All rights reserved.
          </p>
          <p className="max-w-2xl text-center md:text-right leading-relaxed text-slate-500">
            Disclaimer: MedPredict is built for early informational awareness. Results do not constitute professional diagnosis or doctor clinical validation.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
