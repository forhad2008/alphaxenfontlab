import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutDesigner } from './components/AboutDesigner';
import { FeaturedTypefaces } from './components/FeaturedTypefaces';
import { TypefacePlayground } from './components/TypefacePlayground';
import { DesignPhilosophy } from './components/DesignPhilosophy';
import { FoundryProfile } from './components/FoundryProfile';
import { ApplicationsSection } from './components/ApplicationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#04030a] text-[#F3F4F6] flex flex-col font-sans selection:bg-[#3b82f6]/30 selection:text-[#c4b5fd]">
      <Navbar onNavigate={scrollToSection} />

      <main className="flex-1">
        <Hero
          onExploreTypefaces={() => scrollToSection('typefaces')}
          onAboutFoundry={() => scrollToSection('foundry')}
        />
        <AboutDesigner />
        <FeaturedTypefaces />
        <TypefacePlayground />
        <DesignPhilosophy />
        <FoundryProfile />
        <ApplicationsSection />
        <ContactSection />
      </main>

      <Footer onNavigate={scrollToSection} />
    </div>
  );
}

