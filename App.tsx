import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { InfoStrip } from './components/InfoStrip';
import { About } from './components/About';
import { Services } from './components/Services';
import { BeforeAfter } from './components/BeforeAfter';
import { Gallery } from './components/Gallery';
import { DoctorProfile } from './components/DoctorProfile';
import { Testimonials } from './components/Testimonials';
import { ContactFooter } from './components/ContactFooter';
import { AIChat } from './components/AIChat';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="font-sans antialiased text-brand-dark bg-brand-light overflow-x-hidden selection:bg-brand-accent selection:text-white">
      <Navbar isScrolled={isScrolled} />
      
      <main>
        <Hero />
        <InfoStrip />
        <About />
        <Services />
        <BeforeAfter />
        <Gallery />
        <DoctorProfile />
        <Testimonials />
        <ContactFooter />
      </main>

      <AIChat />
    </div>
  );
}