import React from 'react';
import Navbar from '../components/Navbar';
import ContactButton from '../components/ContactButton';
import HalftoneReveal from '../components/HalftoneReveal';
import TechText from '../components/TechText';
import FadeIn from '../components/FadeIn';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative w-full h-screen flex flex-col justify-between overflow-x-clip bg-[#0C0C0C] select-none">
      {/* 1. Top Area: Navbar + TechText Hero Name */}
      <div className="w-full flex flex-col z-20">
        <Navbar />

        <div className="w-full px-2 sm:px-4 md:px-6 mt-1 sm:mt-2 flex items-center justify-center">
          <FadeIn delay={0.15} y={30} className="w-full">
            <div className="w-full h-[120px] sm:h-[150px] md:h-[180px] lg:h-[200px] relative">
              <TechText
                text="HI, I'M ABHIJEET"
                fontFamily="'Kanit', sans-serif"
                fontWeight={900}
                fontSize={160}
                letterSpacing={-0.03}
                color="#E2E8F0"
                accentColor="#38bdf8"
                align="center"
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
          </FadeIn>
        </div>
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
          revealRadius={160}
          linger={1.5}
          wander={true}
          clickBurst={true}
          className="w-full h-full cursor-crosshair"
        />

        {/* Floating Interactive Pill */}
        <div className="absolute -bottom-4 sm:-bottom-6 left-1/2 -translate-x-1/2 text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/60 flex items-center gap-1.5 pointer-events-none whitespace-nowrap select-none bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 shadow-lg">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span>Interactive Portrait • Hover to reveal</span>
        </div>
      </div>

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
