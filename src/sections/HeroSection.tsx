import React from 'react';
import Navbar from '../components/Navbar';
import ContactButton from '../components/ContactButton';
import Magnet from '../components/Magnet';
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

      {/* 3. Hero Portrait: Centered both vertically and horizontally with Magnet */}
      <FadeIn
        delay={0.6}
        y={30}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[320px] sm:w-[420px] md:w-[500px] lg:w-[580px] xl:w-[620px] max-w-[90vw] pointer-events-auto"
      >
        <Magnet
          padding={150}
          strength={3}
          activeTransition="transform 0.3s ease-out"
          inactiveTransition="transform 0.6s ease-in-out"
          className="w-full flex items-center justify-center"
        >
          <img
            src="./abhijeet.png"
            alt="Abhijeet Goswami"
            draggable={false}
            className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-[0_25px_50px_rgba(0,0,0,0.9)]"
          />
        </Magnet>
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
