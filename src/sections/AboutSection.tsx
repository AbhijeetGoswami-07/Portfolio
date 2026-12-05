import React, { useState, useEffect } from 'react';
import FadeIn from '../components/FadeIn';
import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';
import Lanyard from '../components/Lanyard';
import FolderFloat from '../components/FolderFloat';
import { generateLanyardTextures, type LanyardTextures } from '../utils/lanyardTextures';

export const AboutSection: React.FC = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [lanyardTextures, setLanyardTextures] = useState<LanyardTextures | null>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    let active = true;
    generateLanyardTextures('./abhijeet_avatar.png').then((textures) => {
      if (active) setLanyardTextures(textures);
    });
    return () => {
      active = false;
    };
  }, []);
  return (
    <section
      id="about"
      className="relative w-full bg-[#0C0C0C] flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 pt-16 sm:pt-20 pb-12 sm:pb-16 overflow-hidden select-none"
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

      {/* Central Content */}
      <div className="relative z-10 flex flex-col items-center max-w-6xl w-full mx-auto">
        <FadeIn delay={0} y={40} className="text-center mb-10 sm:mb-14">
          <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-3 block">
            Data Science & Engineering • MITAOE &apos;29 • CGPA 7.98
          </span>
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(3rem,10vw,140px)]">
            About me
          </h2>
        </FadeIn>

        {/* 2-Column Responsive Grid: Interactive 3D Lanyard Card + Bio & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full">
          {/* Left Column (5 cols): Interactive 3D Lanyard Badge */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center w-full">
            <FadeIn delay={0.15} y={30} className="w-full flex flex-col items-center">
              <div className="relative w-full lg:w-[115%] lg:-ml-[7.5%] h-[450px] sm:h-[490px] md:h-[520px] select-none">
                <Lanyard
                  frontImage={lanyardTextures?.frontImage || './abhijeet_avatar.png'}
                  backImage={lanyardTextures?.backImage}
                  strapImage={lanyardTextures?.strapImage}
                  imageFit="cover"
                  cardColor="#121218"
                  strapColor="#14141B"
                  orientation="portrait"
                  finish="glossy"
                  cornerRadius={0.28}
                  size={0.6}
                  anchor="center"
                  strapLength={0.42}
                  strapWidth={0.72}
                  metal="silver"
                  gravity={1}
                  damping={0.5}
                  elasticity={0.55}
                  breeze={0.45}
                  interactive={true}
                  intro={true}
                  className="w-full h-full"
                />
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-[11px] text-[#94a3b8] pointer-events-none whitespace-nowrap backdrop-blur-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                  <span>Drag to swing • Click to flip</span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column (7 cols): Bio, Stats, and Contact */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left w-full">
            <AnimatedText
              text="I am a second-year Data Science student at MIT Academy of Engineering, Alandi, Pune. Inspired by the composure of MS Dhoni, I tackle complex data, full-stack systems, and AI challenges with focus, intent, and precision. Let's build something incredible together!"
              className="text-[#D7E2EA] font-medium leading-relaxed text-[clamp(1rem,1.8vw,1.3rem)] px-2 lg:px-0"
            />

            {/* Academic & Experience Stats */}
            <FadeIn delay={0.2} y={25} className="w-full mt-8 sm:mt-10">
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 w-full">
                <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col items-center justify-center">
                  <span className="font-black text-2xl sm:text-3xl text-cyan-400 font-kanit">93.6%</span>
                  <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#94a3b8] mt-1 font-medium">SSC Exam</span>
                </div>
                <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col items-center justify-center">
                  <span className="font-black text-2xl sm:text-3xl text-purple-400 font-kanit">82.5%</span>
                  <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#94a3b8] mt-1 font-medium">HSC Science</span>
                </div>
                <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col items-center justify-center">
                  <span className="font-black text-2xl sm:text-3xl text-sky-400 font-kanit">7.98</span>
                  <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#94a3b8] mt-1 font-medium">MITAOE CGPA</span>
                </div>
                <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col items-center justify-center">
                  <span className="font-black text-2xl sm:text-3xl text-pink-400 font-kanit">282+</span>
                  <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#94a3b8] mt-1 font-medium">Activities</span>
                </div>
                <div className="col-span-2 sm:col-span-1 p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col items-center justify-center">
                  <span className="font-black text-2xl sm:text-3xl text-emerald-400 font-kanit">5+</span>
                  <span className="text-[10px] sm:text-xs uppercase tracking-wider text-[#94a3b8] mt-1 font-medium">Projects</span>
                </div>
              </div>
            </FadeIn>

            {/* Contact Button */}
            <div className="mt-8 sm:mt-10">
              <FadeIn delay={0.25} y={20}>
                <ContactButton />
              </FadeIn>
            </div>
          </div>
        </div>

        {/* Interactive Certificates Showcase: 2-Column Responsive Layout */}
        <FadeIn delay={0.25} y={25} className="w-full mt-10 sm:mt-14 pt-10 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start w-full">
            {/* Left Column: Heading, Bio, Stats & Issuing Organizations */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
              <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-2 block font-mono">
                Verified Credentials
              </span>
              <h3 className="hero-heading font-black uppercase text-3xl sm:text-4xl md:text-5xl text-[#D7E2EA] mb-3">
                Certificates & Honors
              </h3>
              <p className="text-sm sm:text-base text-[#94a3b8] leading-relaxed mb-5 max-w-lg">
                Verified technical credentials spanning Artificial Intelligence, Cybersecurity, Cloud, Data Analytics, Python, JavaScript, and Operating Systems.
              </p>

              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs text-[#D7E2EA]/90 font-medium select-none mb-5">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span>
                  {isMobile
                    ? 'Tap folder to toggle • Drag & fling in 0G'
                    : 'Drag & fling tags in 0G • Click folder to toggle'}
                </span>
              </div>

              {/* Quick credential stats strip */}
              <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-5 border-t border-white/10 w-full max-w-md mb-4">
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 flex flex-col items-center lg:items-start">
                  <span className="font-bold text-2xl text-white font-kanit">21</span>
                  <span className="text-[10px] text-[#94a3b8] uppercase tracking-wider font-medium mt-0.5">Verified</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 flex flex-col items-center lg:items-start">
                  <span className="font-bold text-2xl text-cyan-400 font-kanit">0G</span>
                  <span className="text-[10px] text-[#94a3b8] uppercase tracking-wider font-medium mt-0.5">Physics</span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/5 flex flex-col items-center lg:items-start">
                  <span className="font-bold text-2xl text-purple-400 font-kanit">MITAOE &apos;29</span>
                  <span className="text-[10px] text-[#94a3b8] uppercase tracking-wider font-medium mt-0.5">CGPA 7.98</span>
                </div>
              </div>

              {/* Issuing Organizations Breakdown */}
              <div className="grid grid-cols-3 gap-2.5 w-full max-w-md">
                <div className="px-3 py-2.5 rounded-xl bg-white/[0.025] border border-white/10 flex flex-col items-center lg:items-start">
                  <span className="text-xs font-semibold text-[#D7E2EA]">IBM SkillsBuild</span>
                  <span className="text-[10px] font-mono text-cyan-400 mt-0.5">08 Badges</span>
                </div>
                <div className="px-3 py-2.5 rounded-xl bg-white/[0.025] border border-white/10 flex flex-col items-center lg:items-start">
                  <span className="text-xs font-semibold text-[#D7E2EA]">Cisco Academy</span>
                  <span className="text-[10px] font-mono text-purple-400 mt-0.5">09 Badges</span>
                </div>
                <div className="px-3 py-2.5 rounded-xl bg-white/[0.025] border border-white/10 flex flex-col items-center lg:items-start">
                  <span className="text-xs font-semibold text-[#D7E2EA]">Anthropic</span>
                  <span className="text-[10px] font-mono text-pink-400 mt-0.5">04 Badges</span>
                </div>
              </div>
            </div>

            {/* Right Column: Zero-Gravity FolderFloat (starts open in 0G to fill space immediately) */}
            <div className="lg:col-span-7 flex items-center justify-center relative w-full pt-72 sm:pt-72 lg:pt-[265px] pb-6">
              <FolderFloat
                items={[
                  'Getting Started with Artificial Intelligence',
                  'Getting Started with Cybersecurity',
                  'Journey to Cloud: Envisioning Your Solution',
                  'AI Efficiencies and Governance',
                  'Career Management Essentials',
                  'Data Analytics Essentials',
                  'Enterprise AI Business Solutions',
                  'Find Insights with AI',
                  'Human-AI Collaborative Planning',
                  'Introduction to Modern AI',
                  'JavaScript Essentials 1',
                  'JavaScript Essentials 2',
                  'Operating Systems Basics',
                  'Python Essentials 1',
                  'Python Essentials 2',
                  'Responsible AI and Risk Management',
                  'Apply AI: Analyze Customer Reviews',
                  'Claude 101',
                  'AI Fluency: Framework & Foundations',
                  'AI Fluency for students',
                  'AI Fluency for nonprofits'
                ]}
                label="Certificates"
                sublabel="21 Verified Credentials"
                trigger="click"
                defaultOpen={true}
                closeOnSelect={false}
                physics={true}
                drift={0.6}
                openDuration={420}
                stagger={24}
                folderColor="#141418"
                frontColor="#1c1c24"
                paperColor="#282834"
                itemColor="#181820"
                itemTextColor="#D7E2EA"
                labelColor="#FFFFFF"
                width={isMobile ? 190 : 220}
                height={isMobile ? 140 : 154}
                spread={isMobile ? 165 : 310}
                lift={isMobile ? 22 : 26}
              />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default AboutSection;
