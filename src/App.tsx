import React from 'react';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';

export const App: React.FC = () => {
  return (
    <main
      className="w-full min-h-screen bg-[#0C0C0C] text-[#D7E2EA] font-kanit select-none"
      style={{ overflowX: 'clip' }}
    >
      {/* 1. Hero Section with Magnet Portrait */}
      <HeroSection />

      {/* 2. Marquee Section with Project Screenshots */}
      <MarqueeSection />

      {/* 3. About Section with Stats */}
      <AboutSection />

      {/* 4. Services Section with Technical Capabilities */}
      <ServicesSection />

      {/* 5. Projects Section with CampusNet, NetSage-AI, Safar & Saloon */}
      <ProjectsSection />
    </main>
  );
};

export default App;
