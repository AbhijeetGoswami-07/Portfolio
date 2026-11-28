import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import ContactButton from '../components/ContactButton';
import HalftoneReveal from '../components/HalftoneReveal';
import CardSwap, { Card } from '../components/CardSwap';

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
  {
    number: '04',
    name: 'ReUseHub',
    category: 'Sustainable AI',
    link: 'https://github.com/AbhijeetGoswami-07/ReUseHub',
    description:
      'A zero-waste circular economy & upcycling platform featuring AI product material diagnostics, 5 waste prevention pathways (Reuse, Repair, Upcycle, Donate, Recycle), interactive DIY blueprints, a community marketplace, and real-time ecological impact metrics.',
    col1_img1: './projects/reusehub_2.png',
    col1_img2: './projects/reusehub_3.png',
    col2_img: './projects/reusehub_1.png',
  },
];

interface MoreProjectItem {
  name: string;
  description: string;
  link?: string;
}

const MORE_PROJECTS: MoreProjectItem[] = [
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

const SWAP_CARDS = [
  {
    number: '01',
    name: 'CampusNet',
    category: 'Full Stack',
    tagline: 'Verified student living & accommodation radar',
    techStack: 'React • Node.js • Supabase • Leaflet',
    link: 'https://github.com/AbhijeetGoswami-07/CampusNet',
    image: './projects/campusnet_3.png',
  },
  {
    number: '02',
    name: 'NetSage-AI',
    category: 'Network AI',
    tagline: 'Enterprise Cisco CLI parser & deterministic protocol engine',
    techStack: 'Python • FastAPI • Cisco CLI • LLM Rules',
    link: 'https://github.com/AbhijeetGoswami-07/NetSage-AI',
    image: './projects/netsage_3.png',
  },
  {
    number: '03',
    name: 'Safar and Saloon',
    category: 'Creative Tech',
    tagline: 'Vintage Hi-Fi dual-mode retro radio streaming 10 channels',
    techStack: 'React • Web Audio API • 60FPS Canvas',
    link: 'https://github.com/AbhijeetGoswami-07/Safar-And-Saloon',
    image: './projects/safar_3.png',
  },
  {
    number: '04',
    name: 'ReUseHub',
    category: 'Sustainable AI',
    tagline: 'Zero-waste upcycling diagnostics & blueprint marketplace',
    techStack: 'TypeScript • React • Supabase • AI Diagnostics',
    link: 'https://github.com/AbhijeetGoswami-07/ReUseHub',
    image: './projects/reusehub_1.png',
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
              accentColor={index === 0 ? '#38bdf8' : index === 1 ? '#a855f7' : index === 2 ? '#f43f5e' : '#10b981'}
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
        <FadeIn delay={0} y={40} className="w-full text-center mb-8 sm:mb-12">
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(3rem,12vw,160px)]">
            Project
          </h2>
        </FadeIn>

        {/* Interactive 3D CardSwap Showcase */}
        <FadeIn delay={0.1} y={30} className="w-full flex flex-col items-center mb-16 sm:mb-24">
          <div className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-[#D7E2EA]/70 select-none">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono uppercase tracking-wider text-[11px] text-cyan-300">
              Interactive 3D Deck • Drag, fling, or click to swap
            </span>
          </div>

          <div className="w-full max-w-4xl h-[440px] sm:h-[480px] md:h-[520px] relative flex items-center justify-center">
            <CardSwap
              width={460}
              height={315}
              cardDistance={48}
              verticalDistance={56}
              depth={85}
              skewAmount={6}
              delay={4000}
              pauseOnHover={true}
              draggable={true}
              theme="dark"
            >
              {SWAP_CARDS.map((card) => (
                <Card key={card.name}>
                  <div className="w-full h-full p-4 sm:p-5 flex flex-col justify-between bg-[#15141B] text-[#f4f4f5] select-none border border-white/10 rounded-[inherit]">
                    {/* Card Top bar */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] sm:text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                          {card.category}
                        </span>
                        <span className="text-xs text-white/50 font-mono">{card.number}</span>
                      </div>
                      <a
                        href={card.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 text-xs font-medium text-white/80 hover:text-white transition-colors bg-white/5 hover:bg-white/15 px-3 py-1 rounded-full border border-white/10"
                      >
                        <span>View Code</span>
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>

                    {/* Project Image Mockup */}
                    <div className="relative w-full h-[180px] sm:h-[195px] my-2 rounded-xl overflow-hidden border border-white/10 bg-black/60">
                      <img
                        src={card.image}
                        alt={card.name}
                        className="w-full h-full object-cover pointer-events-none select-none"
                        draggable={false}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                      <div className="absolute bottom-2.5 left-3 right-3 text-left">
                        <h4 className="font-bold text-white text-base sm:text-lg tracking-tight drop-shadow-md">
                          {card.name}
                        </h4>
                        <p className="text-[11px] sm:text-xs text-white/80 line-clamp-1 drop-shadow-sm">
                          {card.tagline}
                        </p>
                      </div>
                    </div>

                    {/* Card Footer */}
                    <div className="flex items-center justify-between text-[11px] text-white/50 pt-1 border-t border-white/5">
                      <span className="truncate max-w-[260px] font-mono text-[10px] sm:text-[11px] text-white/60">
                        {card.techStack}
                      </span>
                      <span className="flex items-center gap-1 text-[10px] text-cyan-400 font-medium">
                        <span>Drag or click</span> ↔
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </CardSwap>
          </div>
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
