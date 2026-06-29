import React from 'react';
import Navbar from '../components/home/Navbar';
import Hero from '../components/home/Hero';
import Features from '../components/home/Features';
import HowItWorks from '../components/home/HowItWorks';
import WhyChooseUs from '../components/home/WhyChooseUs';
import FAQ from '../components/home/FAQ';
import Contact from '../components/home/Contact';
import Footer from '../components/home/Footer';

function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-800 antialiased selection:bg-blue-500 selection:text-white">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <WhyChooseUs />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

export default Home;
