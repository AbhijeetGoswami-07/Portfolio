import React from 'react';
import Navbar from '../components/Navbar';
import ContactButton from '../components/ContactButton';
import TechText from '../components/TechText';
import FadeIn from '../components/FadeIn';

export const HeroSection: React.FC = () => {
  const [isTextDisplaced, setIsTextDisplaced] = React.useState(false);

  return (
    <section className="relative w-full h-screen flex flex-col justify-between overflow-x-clip bg-[#0C0C0C] select-none">
      {/* 1. Top Area: Navbar + Layout Anchor for TechText */}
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

      {/* 2. Circular Halftone Dot & Radial Glow Texture behind Portrait */}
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
            {/* Soft spotlight aura behind neck and shoulders */}
            <radialGradient id="heroBackdropGlow" cx="50%" cy="52%" r="48%">
              <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.16" />
              <stop offset="40%" stopColor="#E2E8F0" stopOpacity="0.07" />
              <stop offset="78%" stopColor="#E2E8F0" stopOpacity="0.015" />
              <stop offset="100%" stopColor="#0C0C0C" stopOpacity="0" />
            </radialGradient>

            {/* Radial mask for halftone dots */}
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

            {/* Fine circular halftone dot matrix */}
            <pattern id="halftoneDotGrid" width="11" height="11" patternUnits="userSpaceOnUse">
              <circle cx="5.5" cy="5.5" r="2.0" fill="#E2E8F0" />
            </pattern>

            {/* Subtle fade gradient for outer circular ring */}
            <linearGradient id="haloRingStroke" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E2E8F0" stopOpacity="0.10" />
              <stop offset="60%" stopColor="#E2E8F0" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#E2E8F0" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Soft atmospheric glow */}
          <circle cx="300" cy="300" r="292" fill="url(#heroBackdropGlow)" />

          {/* Halftone dot pattern inside circle */}
          <rect
            width="600"
            height="600"
            fill="url(#halftoneDotGrid)"
            mask="url(#halftoneCircleMask)"
          />

          {/* Subtle outer circular frame ring */}
          <circle
            cx="300"
            cy="300"
            r="292"
            stroke="url(#haloRingStroke)"
            strokeWidth="1.25"
          />
        </svg>
      </div>

      {/* 3. TechText Hero Headline: Behind portrait hair at rest (z-10), elevates on top while dragging (z-30) */}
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

      {/* 5. Floating Left & Right Flank Content (Fills empty space on desktop) */}
      <div className="absolute inset-0 pointer-events-none z-[25] flex items-center justify-between px-6 md:px-12 lg:px-16 pt-20">
        {/* Left Flank Info */}
        <div className="hidden lg:flex flex-col gap-2.5 max-w-[280px] pointer-events-auto select-none">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span>Data Science & AI</span>
          </div>
          <p className="text-sm text-[#D7E2EA] font-medium leading-relaxed">
            Engineering deterministic network AI, verified living radar platforms, and interactive creative tech.
          </p>
          <div className="flex items-center gap-2 text-xs font-medium text-[#D7E2EA]/70">
            <span>📍 Pune, India</span>
            <span>•</span>
            <span>MITAOE &apos;27</span>
          </div>
        </div>

        {/* Right Flank Info */}
        <div className="hidden lg:flex flex-col items-end gap-2.5 text-right max-w-[280px] pointer-events-auto select-none">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#D7E2EA]/70">
            Engineering Pillars
          </span>
          <div className="flex flex-col items-end gap-1.5">
            <span className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#D7E2EA] backdrop-blur-sm">
              Deterministic Network AI
            </span>
            <span className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#D7E2EA] backdrop-blur-sm">
              Verified Full-Stack Radar
            </span>
            <span className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#D7E2EA] backdrop-blur-sm">
              Interactive 3D Web & Audio
            </span>
          </div>
        </div>
      </div>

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
