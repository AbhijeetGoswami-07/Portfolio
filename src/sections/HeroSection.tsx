import React from 'react';
import Navbar from '../components/Navbar';
import ContactButton from '../components/ContactButton';
import LivingPortrait from '../components/LivingPortrait';
import FadeIn from '../components/FadeIn';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full h-screen flex flex-col justify-between overflow-x-clip bg-[#0C0C0C] select-none">
      {/* 1. Navbar */}
      <Navbar />

      {/* 2. Hero Heading */}
      <div className="w-full overflow-hidden mt-6 sm:mt-4 md:-mt-5 z-0 text-center flex items-center justify-center px-4 sm:px-6 md:px-8">
        <FadeIn delay={0.15} y={40} className="w-full">
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[11.2vw] sm:text-[11.6vw] md:text-[11.9vw] lg:text-[12.1vw]">
            Hi, i&apos;m Abhijeet
          </h1>
        </FadeIn>
      </div>

      {/* 3. Hero Portrait: Centered Living Portrait with WebGL dough stretch, tilt & eye blinking */}
      <FadeIn delay={0.6} y={30} className="contents">
        <LivingPortrait />
      </FadeIn>

      {/* 4. Bottom Bar */}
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
