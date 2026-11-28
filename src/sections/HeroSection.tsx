import React from 'react';
import Navbar from '../components/Navbar';
import ContactButton from '../components/ContactButton';
import LivingPortrait from '../components/LivingPortrait';
import FadeIn from '../components/FadeIn';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full h-screen flex flex-col justify-between overflow-x-clip bg-[#0C0C0C] select-none">
      {/* 1. Top Area: Navbar + Hero Heading */}
      <div className="w-full flex flex-col z-0">
        <Navbar />

        <div className="w-full px-4 sm:px-6 md:px-8 mt-1 sm:mt-2 text-center flex items-center justify-center">
          <FadeIn delay={0.15} y={30} className="w-full">
            <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap inline-flex items-center justify-center gap-3 sm:gap-4 md:gap-5 text-[10vw] sm:text-[10.8vw] md:text-[11.2vw] lg:text-[11.6vw]">
              <span className="select-none">HI, I&apos;M</span>
              <span className="select-none">ABHIJEET</span>
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* 2. Hero Portrait: Centered Living Portrait with WebGL dough stretch, tilt & eye blinking */}
      <FadeIn delay={0.6} y={30} className="contents">
        <LivingPortrait />
      </FadeIn>

      {/* 3. Bottom Bar */}
      <div className="w-full flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 z-20">
        <FadeIn delay={0.35} y={20}>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px] text-[clamp(0.75rem,1.4vw,1.5rem)]">
            Data Science Student{' '}
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
};

export default HeroSection;
