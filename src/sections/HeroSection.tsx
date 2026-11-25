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

      {/* 2. Hero Heading: Flawlessly framing the 3D character */}
      <div className="w-full flex items-center justify-between px-6 md:px-10 lg:px-14 z-0 mt-2 sm:mt-1">
        {/* Left Side: ABHIJEET */}
        <FadeIn delay={0.15} x={-20} y={0} className="flex-1 text-left z-0 min-w-0">
          <span className="text-xs sm:text-sm uppercase tracking-[0.25em] text-cyan-400 font-semibold mb-1 block">
            Hi, i&apos;m
          </span>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none text-[7.5vw] sm:text-[6.5vw] md:text-[4.8vw] lg:text-[5.2vw] whitespace-nowrap">
            ABHIJEET
          </h1>
        </FadeIn>

        {/* Center Spacer: calibrated to leave clean room for the 3D bust */}
        <div className="w-[180px] sm:w-[260px] md:w-[320px] lg:w-[380px] xl:w-[420px] flex-shrink-0 pointer-events-none" />

        {/* Right Side: GOSWAMI */}
        <FadeIn delay={0.2} x={20} y={0} className="flex-1 text-right z-0 min-w-0">
          <span className="text-xs sm:text-sm uppercase tracking-[0.25em] text-purple-400 font-semibold mb-1 block">
            Data Science & 3D
          </span>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none text-[7.5vw] sm:text-[6.5vw] md:text-[4.8vw] lg:text-[5.2vw] whitespace-nowrap">
            GOSWAMI
          </h1>
        </FadeIn>
      </div>

      {/* 3. Hero Portrait: Centered transparent 3D character bust */}
      <FadeIn delay={0.6} y={30} className="contents">
        <LivingPortrait />
      </FadeIn>

      {/* 4. Bottom Bar */}
      <div className="w-full flex justify-between items-end px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 z-20">
        <FadeIn delay={0.35} y={20}>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[240px] md:max-w-[280px] text-[clamp(0.75rem,1.4vw,1.4rem)]">
            Data Science student & creative developer turning data into precision results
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
