import React from 'react';
import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full bg-[#0C0C0C] flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20 overflow-hidden select-none"
    >
      {/* Decorative 3D Corner Element 1: Top-Left Moon Icon */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-0 pointer-events-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt="3D Moon Icon"
          className="w-[120px] sm:w-[160px] md:w-[210px] object-contain select-none"
        />
      </FadeIn>

      {/* Decorative 3D Corner Element 2: Top-Right Lego Icon */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-0 pointer-events-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt="3D Lego Icon"
          className="w-[120px] sm:w-[160px] md:w-[210px] object-contain select-none"
        />
      </FadeIn>

      {/* Decorative 3D Corner Element 3: Bottom-Left 3D Object */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-0 pointer-events-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt="3D Abstract Object"
          className="w-[100px] sm:w-[140px] md:w-[180px] object-contain select-none"
        />
      </FadeIn>

      {/* Decorative 3D Corner Element 4: Bottom-Right 3D Group */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-0 pointer-events-none"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt="3D Group Object"
          className="w-[130px] sm:w-[170px] md:w-[220px] object-contain select-none"
        />
      </FadeIn>

      {/* Central Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
        <FadeIn delay={0} y={40}>
          <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-3 block">
            Data Science & Engineering • MITAOE Pune
          </span>
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(3rem,12vw,160px)]">
            About me
          </h2>
        </FadeIn>

        <div className="h-10 sm:h-12 md:h-14" />

        <AnimatedText
          text="I am a second-year Data Science student at MIT Academy of Engineering, Alandi, Pune. Inspired by the composure of MS Dhoni, I tackle complex data, full-stack systems, and AI challenges with focus, intent, and precision. Let's build something incredible together!"
          className="text-[#D7E2EA] font-medium leading-relaxed max-w-[620px] text-[clamp(1rem,2vw,1.35rem)] text-center px-4"
        />

        {/* Academic & Experience Stats */}
        <FadeIn delay={0.2} y={25} className="w-full mt-12 sm:mt-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col items-center justify-center">
              <span className="font-black text-3xl sm:text-4xl text-cyan-400 font-kanit">93.6%</span>
              <span className="text-xs uppercase tracking-wider text-[#94a3b8] mt-1 font-medium">SSC Exam</span>
            </div>
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col items-center justify-center">
              <span className="font-black text-3xl sm:text-4xl text-purple-400 font-kanit">82.5%</span>
              <span className="text-xs uppercase tracking-wider text-[#94a3b8] mt-1 font-medium">HSC Science</span>
            </div>
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col items-center justify-center">
              <span className="font-black text-3xl sm:text-4xl text-pink-400 font-kanit">282+</span>
              <span className="text-xs uppercase tracking-wider text-[#94a3b8] mt-1 font-medium">Activities</span>
            </div>
            <div className="p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col items-center justify-center">
              <span className="font-black text-3xl sm:text-4xl text-emerald-400 font-kanit">5+</span>
              <span className="text-xs uppercase tracking-wider text-[#94a3b8] mt-1 font-medium">Projects</span>
            </div>
          </div>
        </FadeIn>

        <div className="h-12 sm:h-16" />

        {/* Contact Button */}
        <FadeIn delay={0.25} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
};

export default AboutSection;
