import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';

interface ProjectCardData {
  number: string;
  name: string;
  category: string;
  link: string;
  description: string;
  tech: string[];
  col1_img1: string;
  col1_img2: string;
  col2_img: string;
}

const PROJECTS: ProjectCardData[] = [
  {
    number: '01',
    name: 'CampusNet',
    category: 'Full Stack • React • Supabase',
    link: 'https://github.com/AbhijeetGoswami-07/CampusNet',
    description:
      'A verified student accommodation & living platform for Pune universities (COEP, MIT-WPU, Symbiosis, VIT) featuring transparent recurring expense breakdowns, side-by-side PG/hostel comparison, verified campus radius radar, and roommate compatibility matching with zero brokerage.',
    tech: ['React', 'TypeScript', 'Vite', 'Supabase', 'Leaflet', 'Tailwind CSS'],
    col1_img1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
    col1_img2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
    col2_img:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85',
  },
  {
    number: '02',
    name: 'NetSage-AI',
    category: 'Network AI • Cisco IOS • Python',
    link: 'https://github.com/AbhijeetGoswami-07/NetSage-AI',
    description:
      'An enterprise AI network troubleshooting tool featuring 10 deterministic protocol rule checkers (OSPF, VLAN, ARP, ACL), real-time Cisco CLI parsing, and a 5-stage human-governed verification pipeline across 40+ benchmark cases.',
    tech: ['Python', 'Network AI', 'Cisco IOS', 'SQLite', 'Rule Engine'],
    col1_img1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
    col1_img2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
    col2_img:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85',
  },
  {
    number: '03',
    name: 'Safar and Saloon',
    category: 'Creative Tech • Web Audio API • 60 FPS',
    link: 'https://github.com/AbhijeetGoswami-07/Safar-And-Saloon',
    description:
      'An immersive dual-mode retro Hi-Fi radio web platform streaming 150+ curated tracks across 10 vintage FM/AM frequencies with 60 FPS procedural perspective canvas rendering, realistic Web Audio API sound synthesis, sleep timers, and printable souvenir ticket generation.',
    tech: ['JavaScript', 'Node.js', 'Web Audio API', 'HTML5 Canvas', 'Tailwind CSS'],
    col1_img1:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
    col1_img2:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
    col2_img:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85',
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

  return (
    <div
      ref={containerRef}
      className="h-[85vh] flex items-center justify-center sticky top-24 md:top-32"
      style={{
        top: `calc(${index * 28}px + 6rem)`,
      }}
    >
      <motion.div
        style={{ scale }}
        className="w-full max-w-6xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 sm:p-7 md:p-9 flex flex-col justify-between shadow-2xl overflow-hidden"
      >
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#D7E2EA]/20">
          <div className="flex items-center gap-4 sm:gap-8">
            <span className="font-black text-[#D7E2EA] leading-none text-[clamp(2.5rem,6vw,5rem)] select-none">
              {project.number}
            </span>
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold">
                {project.category}
              </span>
              <h3 className="font-medium uppercase text-[#D7E2EA] text-xl sm:text-2xl md:text-3xl mt-0.5">
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton href={project.link} label="View Project ↗" />
        </div>

        {/* Project Description Banner */}
        <p className="text-sm sm:text-base text-[#D7E2EA]/80 font-light leading-relaxed my-4">
          {project.description}
        </p>

        {/* Bottom Row - 2 Column Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
          {/* Left Column (40% width / 5 cols) - 2 Stacked Images */}
          <div className="md:col-span-5 flex flex-col gap-4 sm:gap-6">
            <div className="w-full h-[clamp(110px,14vw,200px)] rounded-[30px] sm:rounded-[40px] md:rounded-[45px] overflow-hidden bg-[#18181B]">
              <img
                src={project.col1_img1}
                alt={`${project.name} preview 1`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
            <div className="w-full h-[clamp(140px,18vw,280px)] rounded-[30px] sm:rounded-[40px] md:rounded-[45px] overflow-hidden bg-[#18181B]">
              <img
                src={project.col1_img2}
                alt={`${project.name} preview 2`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

          {/* Right Column (60% width / 7 cols) - 1 Tall Image */}
          <div className="md:col-span-7 w-full h-[clamp(260px,34vw,490px)] rounded-[40px] sm:rounded-[50px] md:rounded-[60px] overflow-hidden bg-[#18181B]">
            <img
              src={project.col2_img}
              alt={`${project.name} main showcase`}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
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
          <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-2 block">
            Featured Engineering & Software
          </span>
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

        {/* Additional Hardware & Analytics Projects */}
        <div className="w-full mt-24 pt-16 border-t border-[#D7E2EA]/15 flex flex-col items-center text-center">
          <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/60 mb-2 font-medium">
            Additional Initiatives
          </span>
          <h3 className="hero-heading font-black uppercase text-3xl sm:text-4xl mb-10">
            Hardware & Data Analytics
          </h3>

          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-4xl">
            <div className="p-7 rounded-[32px] bg-white/5 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-cyan-400 font-semibold tracking-wider uppercase block mb-2">
                  Engineering • Hardware & Software
                </span>
                <h4 className="text-2xl font-medium text-white mb-3">
                  Floating Waste Collector
                </h4>
                <p className="text-sm text-[#94a3b8] leading-relaxed">
                  Autonomous solution for water body cleanup using integrated hardware-software logic, sensor feedback, and eco-friendly collection mechanisms.
                </p>
              </div>
            </div>

            <div className="p-7 rounded-[32px] bg-white/5 border border-white/10 hover:border-purple-400/50 transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="text-[10px] text-purple-400 font-semibold tracking-wider uppercase block mb-2">
                  Python & SQL • Data Analysis
                </span>
                <h4 className="text-2xl font-medium text-white mb-3">
                  Student Expense Tracker
                </h4>
                <p className="text-sm text-[#94a3b8] leading-relaxed">
                  Personal finance analytics platform analyzing student spending patterns, automated categorization, and visual budgeting with structured data pipelines.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Footer Section */}
        <div id="contact" className="w-full mt-32 pt-20 border-t border-[#D7E2EA]/15 flex flex-col items-center text-center">
          <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-3">
            Get In Touch
          </span>
          <h3 className="hero-heading font-black uppercase text-4xl sm:text-6xl mb-6">
            Let&apos;s Build Together
          </h3>
          <p className="text-[#94a3b8] max-w-xl text-base sm:text-lg mb-10 leading-relaxed font-light">
            I am available for technical discussions, software engineering opportunities, and data science collaborations.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:abhijeetgoswami0456@gmail.com"
              className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white uppercase text-sm tracking-widest font-medium transition-all"
            >
              abhijeetgoswami0456@gmail.com
            </a>
            <a
              href="tel:+919403626322"
              className="px-8 py-3.5 rounded-full border border-white/20 hover:border-white text-white uppercase text-sm tracking-widest font-medium transition-all"
            >
              +91 94036 26322
            </a>
            <a
              href="https://github.com/AbhijeetGoswami-07"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full border border-white/20 hover:border-white text-white uppercase text-sm tracking-widest font-medium transition-all"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/abhijeet-goswami-501001392"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full border border-white/20 hover:border-white text-white uppercase text-sm tracking-widest font-medium transition-all"
            >
              LinkedIn ↗
            </a>
          </div>

          <div className="mt-20 text-xs text-[#94a3b8]/40 uppercase tracking-widest font-light">
            © 2026 ABHIJEET GOSWAMI • DATA SCIENCE & ENGINEERING • PUNE, INDIA
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
