import React, { useState } from 'react';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission (no backend functionality)
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-2 text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider">
            Contact
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
            Get In Touch With Us
          </h2>
          <div className="h-1.5 w-20 bg-blue-600 mx-auto rounded-full" />
          <p className="text-lg text-slate-600">
            Have questions about our predictions or privacy? Send us a message and our support team will respond quickly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Side: Contact Information */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900">Contact Information</h3>
              <p className="text-slate-600 leading-relaxed">
                If you have inquiries about custom integrations or clinical partnerships, feel free to contact our administrative desk directly.
              </p>
            </div>

            <div className="space-y-6 my-8">
              <div className="flex items-center space-x-4">
                <div className="p-4 rounded-2xl bg-blue-600 text-white shadow-md">
                  <FaEnvelope className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Email Us</p>
                  <p className="font-semibold text-slate-900">support@medpredict.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-4 rounded-2xl bg-blue-600 text-white shadow-md">
                  <FaPhoneAlt className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Call Us</p>
                  <p className="font-semibold text-slate-900">+1 (555) 019-2834</p>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="p-4 rounded-2xl bg-blue-600 text-white shadow-md">
                  <FaMapMarkerAlt className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Visit Us</p>
                  <p className="font-semibold text-slate-900">Medical Center Building, Suite 400, NY</p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-cyan-50/50 border border-cyan-100">
              <p className="text-sm text-cyan-800 leading-relaxed">
                🛡️ <strong>Note on privacy:</strong> Any communication sent through this form is encrypted and treated with strict medical record confidentiality parameters.
              </p>
            </div>
          </div>

          {/* Right Side: Form Card */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-100 shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-900"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-900"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    required
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitted}
                  className={`w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-xl font-bold text-white shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-150 cursor-pointer ${
                    isSubmitted ? 'bg-green-600 hover:bg-green-600' : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  <FaPaperPlane className="h-4 w-4" />
                  <span>{isSubmitted ? 'Message Sent Successfully!' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Contact;
