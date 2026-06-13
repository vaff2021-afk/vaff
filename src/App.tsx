/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutVAFF from './components/AboutVAFF';
import HowItWorks from './components/HowItWorks';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');

  // Smooth scroll handler
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // height of sticky navbar
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  // Scroll spy effect to highlight navigation items automatically
  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = ['hero', 'introduction', 'how-it-works', 'contact'];
      const scrollPosition = window.scrollY + 160;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollSpy);
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  return (
    <div className="bg-slate-950 font-sans antialiased text-slate-200">
      
      {/* Premium background mesh lights decoration */}
      <div className="fixed top-0 inset-x-0 h-[500px] bg-gradient-to-b from-amber-600/10 via-cyan-500/5 to-transparent pointer-events-none z-0" />
      
      {/* Sticky Navigation Menu */}
      <Navbar onScrollToSection={handleScrollToSection} activeSection={activeSection} />

      {/* Main Page Layout */}
      <main className="relative z-10">
        
        {/* Unit 01: Hero Header */}
        <Hero onScrollToSection={handleScrollToSection} />

        {/* Unit 02: Introduction */}
        <AboutVAFF />

        {/* Unit 03: Diagram/Core mechanics */}
        <HowItWorks />

        {/* Unit 04: Leads Registration inputs */}
        <RegistrationForm />

      </main>

      {/* Unit 05: Expanded FAQ & corporate links footer */}
      <Footer />

    </div>
  );
}
