import React from 'react';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';

export const App: React.FC = () => {
  return (
    <main
      className="w-full min-h-screen bg-[#0C0C0C] text-[#D7E2EA] font-kanit select-none"
      style={{ overflowX: 'clip' }}
    >
      {/* 1. Hero Section with Abhijeet 3D Living Face */}
      <HeroSection />

      {/* 2. About Section with Stats */}
      <AboutSection />

      {/* 3. Services Section with Technical Capabilities */}
      <ServicesSection />

      {/* 4. Projects Section with CampusNet, NetSage-AI, Safar & Saloon */}
      <ProjectsSection />
    </main>
  );
};

export default App;
