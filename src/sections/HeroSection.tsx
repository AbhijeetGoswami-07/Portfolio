import React from 'react';
import Navbar from '../components/Navbar';
import ContactButton from '../components/ContactButton';
import HalftoneReveal from '../components/HalftoneReveal';
import TechText from '../components/TechText';
import FadeIn from '../components/FadeIn';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full h-screen flex flex-col justify-between overflow-x-clip bg-[#0C0C0C] select-none">
      {/* 1. Top Area: Navbar + Layout Anchor for TechText */}
      <div className="w-full flex flex-col z-20">
        <Navbar />

        <div className="w-full px-2 sm:px-4 md:px-6 mt-1 sm:mt-2 flex items-center justify-center pointer-events-none">
          <div
            id="hero-text-anchor"
            className="w-full h-[120px] sm:h-[150px] md:h-[180px] lg:h-[200px] pointer-events-none"
          />
        </div>
      </div>

      {/* Full-Screen Interactive TechText: Box expanded to full home screen size so dragged letters are never clipped */}
      <div className="absolute inset-0 w-full h-full z-30 pointer-events-none">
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
          className="w-full h-full"
        />
      </div>

      {/* 2. Hero Portrait: Interactive Halftone Illustrated Portrait */}
      <div className="hero-halftone-wrap">
        <HalftoneReveal
          src="./abhijeet_avatar.png"
          fit="contain"
          mode="mono"
          shape="dot"
          cellSize={6}
          angle={45}
          dotScale={1.15}
          inkColor="#FFFFFF"
          paperColor="#0C0C0C"
          contrast={1.3}
          brightness={0.12}
          revealRadius={180}
          linger={1.5}
          wander={true}
          clickBurst={true}
          className="w-full h-full cursor-crosshair"
        />
      </div>

      {/* 3. Floating Left & Right Flank Content (Fills empty space on desktop) */}
      <div className="absolute inset-0 pointer-events-none z-20 flex items-center justify-between px-6 md:px-12 lg:px-16 pt-20">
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
