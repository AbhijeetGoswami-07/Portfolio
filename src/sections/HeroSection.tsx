import React from 'react';
import { Download } from 'lucide-react';
import Navbar from '../components/Navbar';
import ContactButton from '../components/ContactButton';
import TechText from '../components/TechText';
import FadeIn from '../components/FadeIn';
import { PROFILE_CONFIG, RESUME_CONFIG } from '../config/portfolioConfig';

export const HeroSection: React.FC = () => {
  const [isTextDisplaced, setIsTextDisplaced] = React.useState(false);

  return (
    <section
      aria-label="Hero Introduction"
      className="relative w-full h-screen min-h-[620px] flex flex-col justify-between overflow-x-clip bg-[#0C0C0C] select-none"
    >
      <h1 className="sr-only">
        {PROFILE_CONFIG.name} — {PROFILE_CONFIG.title}
      </h1>

      <div className="w-full flex flex-col z-20 pointer-events-none">
        <div className="pointer-events-auto">
          <Navbar />
        </div>

        <div className="w-full px-2 sm:px-4 md:px-6 mt-1 sm:mt-2 flex items-center justify-center pointer-events-none">
          <div
            id="hero-text-anchor"
            className="w-full h-[120px] sm:h-[150px] md:h-[180px] lg:h-[200px] pointer-events-none"
          />
        </div>
      </div>

      <div
        className="absolute left-1/2 bottom-[-4%] sm:bottom-[-3%] md:bottom-[-2%] -translate-x-1/2 pointer-events-none select-none z-[5]"
        style={{
          width: 'min(620px, 90vw, 72vh)',
          height: 'min(620px, 90vw, 72vh)',
        }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 600 600"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>

            <radialGradient id="heroBackdropGlow" cx="50%" cy="52%" r="48%">
              <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.16" />
              <stop offset="40%" stopColor="#E2E8F0" stopOpacity="0.07" />
              <stop offset="78%" stopColor="#E2E8F0" stopOpacity="0.015" />
              <stop offset="100%" stopColor="#0C0C0C" stopOpacity="0" />
            </radialGradient>

            <radialGradient id="halftoneAuraMask" cx="50%" cy="50%" r="49%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.55" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="0.35" />
              <stop offset="78%" stopColor="#ffffff" stopOpacity="0.14" />
              <stop offset="96%" stopColor="#ffffff" stopOpacity="0.03" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <mask id="halftoneCircleMask">
              <circle cx="300" cy="300" r="292" fill="url(#halftoneAuraMask)" />
            </mask>

            <pattern id="halftoneDotGrid" width="11" height="11" patternUnits="userSpaceOnUse">
              <circle cx="5.5" cy="5.5" r="2.0" fill="#E2E8F0" />
            </pattern>

            <linearGradient id="haloRingStroke" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.10" />
              <stop offset="60%" stopColor="#E2E8F0" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0" />
            </linearGradient>
          </defs>

          <circle cx="300" cy="300" r="292" fill="url(#heroBackdropGlow)" />

          <rect
            width="600"
            height="600"
            fill="url(#halftoneDotGrid)"
            mask="url(#halftoneCircleMask)"
          />

          <circle
            cx="300"
            cy="300"
            r="292"
            stroke="url(#haloRingStroke)"
            strokeWidth="1.25"
          />
        </svg>
      </div>

      <div
        className={`absolute inset-0 w-full h-full pointer-events-none ${
          isTextDisplaced ? 'z-30' : 'z-10'
        }`}
      >
        <TechText
          text="HI, I'M ABHIJEET"
          fontFamily="'Kanit', sans-serif"
          fontWeight={900}
          fontSize={160}
          letterSpacing={-0.03}
          color="#E2E8F0"
          gradientColors={['#646973', '#BBCCD7']}
          accentColor="#38bdf8"
          align="center"
          verticalAlign="top"
          anchorId="hero-text-anchor"
          reveal="letter"
          dashLength={4}
          dashGap={2}
          specks={15}
          draggable={true}
          clickKick={true}
          selection={true}
          labels={true}
          sweep={true}
          speed={0.8}
          intro="none"
          onDisplacedChange={setIsTextDisplaced}
          className="w-full h-full"
        />
      </div>

      {/* 4. Hero Portrait: Illustrated Portrait matching reference */}
      <div className="hero-portrait-wrap pointer-events-none select-none z-20">
        <img
          src="./abhijeet_hero.png"
          alt="Abhijeet Goswami"
          className="h-full w-auto max-w-[92vw] object-contain object-bottom pointer-events-none select-none drop-shadow-[0_20px_50px_rgba(0,0,0,0.85)]"
          draggable={false}
        />
      </div>

      {/* 6. Bottom Bar */}
      <div className="w-full flex justify-between items-end px-4 sm:px-6 md:px-10 pb-5 sm:pb-8 md:pb-10 z-20 gap-3">
        <FadeIn delay={0.35} y={20}>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[130px] sm:max-w-[240px] md:max-w-[290px] text-[11px] sm:text-sm md:text-lg bg-[#0C0C0C]/70 sm:bg-transparent px-2.5 py-1 sm:p-0 rounded-lg backdrop-blur-sm sm:backdrop-blur-none">
            Developer &amp; Data Science Student
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20} className="flex items-center gap-2.5">
          {RESUME_CONFIG.enabled && (
            <a
              href={RESUME_CONFIG.url}
              download={RESUME_CONFIG.fileName}
              className="lg:hidden inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 backdrop-blur-md px-3.5 py-2.5 text-[11px] uppercase tracking-wider text-[#D7E2EA] hover:bg-white/10 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>
          )}
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
};

export default HeroSection;
