import React, { Suspense, lazy } from 'react';
import HeroSection from './sections/HeroSection';
import MarqueeSection from './sections/MarqueeSection';

const AboutSection = lazy(() => import('./sections/AboutSection'));
const ExperienceSection = lazy(() => import('./sections/ExperienceSection'));
const SkillsSection = lazy(() => import('./sections/SkillsSection'));
const ServicesSection = lazy(() => import('./sections/ServicesSection'));
const ProjectsSection = lazy(() => import('./sections/ProjectsSection'));

const SectionFallback: React.FC = () => (
  <div className="w-full min-h-[240px] bg-[#0C0C0C]" aria-hidden="true" />
);

export const App: React.FC = () => {
  return (
    <main
      className="w-full min-h-screen bg-[#0C0C0C] text-[#D7E2EA] font-kanit"
      style={{ overflowX: 'clip' }}
    >
      {/* 1. Hero Section with Magnet Portrait */}
      <HeroSection />

      {/* 2. Marquee Section with Project Screenshots */}
      <MarqueeSection />

      <Suspense fallback={<SectionFallback />}>
        {/* 3. About Section with 3D Lanyard & Verified Credentials */}
        <AboutSection />

        {/* 4. Internship Experience Section */}
        <ExperienceSection />

        {/* 5. Technical Skills Section */}
        <SkillsSection />

        {/* 6. What I Can Do Section */}
        <ServicesSection />

        {/* 7. Projects Showcase, Contact & Footer */}
        <ProjectsSection />
      </Suspense>
    </main>
  );
};

export default App;
// @daily-sync
