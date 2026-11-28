import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import ContactButton from '../components/ContactButton';
import HalftoneReveal from '../components/HalftoneReveal';

interface ProjectCardData {
  number: string;
  name: string;
  category: string;
  link: string;
  description: string;
  col1_img1: string;
  col1_img2: string;
  col2_img: string;
}

const PROJECTS: ProjectCardData[] = [
  {
    number: '01',
    name: 'CampusNet',
    category: 'Full Stack',
    link: 'https://github.com/AbhijeetGoswami-07/CampusNet',
    description:
      'A verified student accommodation & living platform for Pune universities (COEP, MIT-WPU, Symbiosis, VIT) featuring transparent recurring expense breakdowns, side-by-side PG/hostel comparison, verified campus radius radar, and roommate compatibility matching with zero brokerage.',
    col1_img1: './projects/campusnet_1.png',
    col1_img2: './projects/campusnet_2.png',
    col2_img: './projects/campusnet_3.png',
  },
  {
    number: '02',
    name: 'NetSage-AI',
    category: 'Network AI',
    link: 'https://github.com/AbhijeetGoswami-07/NetSage-AI',
    description:
      'An enterprise AI network troubleshooting tool featuring 10 deterministic protocol rule checkers (OSPF, VLAN, ARP, ACL), real-time Cisco CLI parsing, and a 5-stage human-governed verification pipeline across 40+ benchmark cases.',
    col1_img1: './projects/netsage_1.png',
    col1_img2: './projects/netsage_2.png',
    col2_img: './projects/netsage_3.png',
  },
  {
    number: '03',
    name: 'Safar and Saloon',
    category: 'Creative Tech',
    link: 'https://github.com/AbhijeetGoswami-07/Safar-And-Saloon',
    description:
      'An immersive dual-mode retro Hi-Fi radio web platform streaming 150+ curated tracks across 10 vintage FM/AM frequencies with 60 FPS procedural perspective canvas rendering, realistic Web Audio API sound synthesis, sleep timers, and printable souvenir ticket generation.',
    col1_img1: './projects/safar_1.png',
    col1_img2: './projects/safar_2.png',
    col2_img: './projects/safar_3.png',
  },
];

interface MoreProjectItem {
  name: string;
  description: string;
  link?: string;
}

const MORE_PROJECTS: MoreProjectItem[] = [
  {
    name: 'ReUseHub',
    description:
      'A zero-waste upcycling platform with AI product diagnostics, DIY blueprints, a second-hand marketplace and impact tracking, built with React, TypeScript and Supabase.',
    link: 'https://github.com/AbhijeetGoswami-07/ReUseHub',
  },
  {
    name: 'Personal Finance Dashboard',
    description:
      'A web application built with Python and Flask to track personal expenses and savings.',
    link: 'https://github.com/AbhijeetGoswami-07/personal-finance-dashboard',
  },
  {
    name: 'Floating Waste Collector',
    description:
      'Autonomous solution for water body cleanup using integrated hardware-software logic.',
  },
  {
    name: 'Student Expense Tracker',
    description:
      'Analyzing personal spending patterns using structured data analysis.',
  },
];

interface ProjectCardProps {
  project: ProjectCardData;
  index: number;
  totalCards: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, totalCards }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const fallback1 = `./projects/${project.col1_img1.substring(project.col1_img1.lastIndexOf('/') + 1)}`;
  const fallback2 = `./projects/${project.col1_img2.substring(project.col1_img2.lastIndexOf('/') + 1)}`;
  const fallback3 = `./projects/${project.col2_img.substring(project.col2_img.lastIndexOf('/') + 1)}`;

  return (
    <div
      ref={containerRef}
      className="h-[85vh] flex items-center justify-center sticky top-24 md:top-32"
      style={{
        top: `${index * 28}px`,
      }}
    >
      <motion.div
        style={{ scale }}
        className="w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col justify-between shadow-2xl overflow-hidden"
      >
        {/* Top row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 sm:pb-6 border-b border-[#D7E2EA]/20">
          <div className="flex items-center gap-4 sm:gap-8">
            <span className="font-black text-[#D7E2EA] leading-none text-[clamp(2.5rem,6vw,5rem)] select-none">
              {project.number}
            </span>
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-semibold">
                {project.category}
              </span>
              <h3 className="font-medium uppercase text-[#D7E2EA] text-xl sm:text-2xl md:text-3xl mt-0.5">
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton href={project.link} label="View Project" />
        </div>

        {/* Bottom row: Two-column image grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 mt-4">
          {/* Left column (40% width / 5 cols) has 2 stacked images */}
          <div className="md:col-span-5 flex flex-col gap-4 sm:gap-6">
            <div className="w-full h-[clamp(130px,16vw,230px)] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#18181B] border border-white/5">
              <img
                src={project.col1_img1}
                alt={`${project.name} preview 1`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                onError={(e) => {
                  e.currentTarget.src = fallback1;
                }}
              />
            </div>
            <div className="w-full h-[clamp(160px,22vw,340px)] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#18181B] border border-white/5">
              <img
                src={project.col1_img2}
                alt={`${project.name} preview 2`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                onError={(e) => {
                  e.currentTarget.src = fallback2;
                }}
              />
            </div>
          </div>

          {/* Right column (60% width / 7 cols) has 1 tall interactive Halftone Reveal showcase */}
          <div className="md:col-span-7 w-full h-[clamp(290px,38vw,570px)] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#18181B] border border-white/5 relative group select-none">
            <HalftoneReveal
              src={project.col2_img}
              mode="duotone"
              shape="dot"
              cellSize={6}
              angle={45}
              inkColor="#D7E2EA"
              accentColor={index === 0 ? '#38bdf8' : index === 1 ? '#a855f7' : '#f43f5e'}
              paperColor="#0C0C0C"
              revealRadius={160}
              wander={true}
              clickBurst={true}
              className="w-full h-full cursor-crosshair"
            />

            {/* Interactive hint badge */}
            <div className="absolute top-4 right-4 sm:top-6 sm:right-6 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/70 pointer-events-none select-none flex items-center gap-1.5 z-20">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              <span>Halftone Reveal • Hover & Click</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="relative w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 px-4 sm:px-6 md:px-10 pt-20 pb-32"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Section Heading: "Project" */}
        <FadeIn delay={0} y={40} className="w-full text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(3rem,12vw,160px)]">
            Project
          </h2>
        </FadeIn>

        {/* 3 Sticky Stacking Cards */}
        <div className="w-full flex flex-col">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.number}
              project={project}
              index={index}
              totalCards={PROJECTS.length}
            />
          ))}
        </div>

        {/* More Projects Section */}
        <div className="w-full max-w-5xl mt-28 pt-16 flex flex-col items-center">
          <FadeIn delay={0} y={30} className="w-full mb-8">
            <h3 className="hero-heading font-black uppercase text-2xl sm:text-3xl md:text-4xl text-left">
              More Projects
            </h3>
          </FadeIn>

          <div className="w-full flex flex-col border-t border-[rgba(215,226,234,0.15)]">
            {MORE_PROJECTS.map((item, i) => (
              <FadeIn
                key={item.name}
                delay={i * 0.1}
                y={20}
                className="w-full py-6 sm:py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[rgba(215,226,234,0.15)] text-left"
              >
                <div className="flex flex-col pr-4">
                  <h4 className="font-medium uppercase text-[#D7E2EA] text-lg sm:text-xl md:text-2xl mb-1">
                    {item.name}
                  </h4>
                  <p className="font-light text-sm sm:text-base text-[#D7E2EA] opacity-60 leading-relaxed max-w-3xl">
                    {item.description}
                  </p>
                </div>

                {item.link && (
                  <div className="flex-shrink-0 self-start sm:self-center">
                    <LiveProjectButton href={item.link} label="View Project" />
                  </div>
                )}
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Contact block (id "contact") */}
        <div id="contact" className="w-full mt-32 pt-20 flex flex-col items-center text-center">
          <FadeIn delay={0} y={30} className="flex flex-col items-center">
            <div className="mb-10">
              <ContactButton label="Contact Me" />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA]">
              <a
                href="mailto:abhijeetgoswami0456@gmail.com"
                className="hover:opacity-70 transition-opacity"
              >
                abhijeetgoswami0456@gmail.com
              </a>
              <span className="opacity-30">•</span>
              <a
                href="https://github.com/AbhijeetGoswami-07"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
              >
                GitHub
              </a>
              <span className="opacity-30">•</span>
              <a
                href="https://www.linkedin.com/in/abhijeet-goswami-501001392"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
              >
                LinkedIn
              </a>
            </div>

            <p className="mt-12 text-xs text-[#D7E2EA]/40 font-light uppercase tracking-wider">
              © 2026 Abhijeet Goswami, Pune, India
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
