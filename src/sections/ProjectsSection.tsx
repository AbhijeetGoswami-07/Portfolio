import React from 'react';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import ContactButton from '../components/ContactButton';
import CardSwap, { Card } from '../components/CardSwap';
import { PROFILE_CONFIG, RESUME_CONFIG } from '../config/portfolioConfig';

type ProjectStatus = 'Completed' | 'Prototype' | 'In Progress';

interface MoreProjectItem {
  name: string;
  status: ProjectStatus;
  description: string;
  link?: string;
}

const MORE_PROJECTS: MoreProjectItem[] = [
  {
    name: 'Floating Waste Collector',
    status: 'Prototype',
    description:
      'Autonomous water-body cleanup prototype combining embedded hardware control and surface-skimming collection logic.',
  },
];

interface SwapCardItem {
  number: string;
  name: string;
  category: string;
  status: ProjectStatus;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  contribution: string;
  techStack: string[];
  link: string;
  image: string;
  color: string;
  titleGradient: string;
  titleColor: string;
  taglineColor: string;
  badgeText: string;
  badgeBg: string;
  badgeBorder: string;
  activeTabClass: string;
  ambientGlow: string;
  dotColor: string;
  buttonStyle: React.CSSProperties;
}

const SWAP_CARDS: SwapCardItem[] = [
  {
    number: '01',
    name: 'CampusNet',
    category: 'Full Stack',
    status: 'Completed',
    tagline: 'Pune Student Accommodation & Living Radar',
    description:
      'Verified Pune student accommodation platform with zero brokerage. Features verified campus radius radar, transparent expense calculators, and roommate matching.',
    problem:
      'Students moving to Pune face unverified PG listings, brokerage fees, and scattered campus proximity info.',
    solution:
      'Centralizes verified accommodations within a 2 km campus radar with transparent expense calculators and roommate filters.',
    contribution:
      'Built the React frontend, interactive Leaflet campus map, filtering workflows, and Supabase backend integration.',
    techStack: ['React', 'Node.js', 'Supabase', 'Leaflet Map', 'Tailwind'],
    link: 'https://github.com/AbhijeetGoswami-07/CampusNet',
    image: './projects/campusnet_home.png',

    color: '#f97316',
    titleGradient: 'bg-gradient-to-r from-orange-400 via-amber-300 to-rose-400 bg-clip-text text-transparent',
    titleColor: 'text-orange-400',
    taglineColor: 'text-amber-200/90',
    badgeText: 'text-orange-400',
    badgeBg: 'bg-orange-500/10',
    badgeBorder: 'border-orange-500/25',
    activeTabClass: 'bg-orange-500/15 border-orange-400 text-orange-300 shadow-[0_0_12px_rgba(249,115,22,0.25)]',
    ambientGlow: 'bg-orange-500/15',
    dotColor: 'bg-orange-400',
    buttonStyle: {
      background: 'linear-gradient(123deg, #240a02 7%, #c2410c 35%, #ea580c 68%, #f59e0b 100%)',
      boxShadow: '0px 4px 14px rgba(234, 88, 12, 0.4), inset 2px 2px 8px #f97316',
      outline: '2px solid white',
      outlineOffset: '-2px',
    },
  },
  {
    number: '02',
    name: 'NetSage-AI',
    category: 'Network AI',
    status: 'Completed',
    tagline: 'Enterprise Cisco CLI Parser & Rule Engine',
    description:
      'Evidence-backed enterprise network diagnostic assistant. Validates 10 deterministic protocol checkers (OSPF, VLAN, ARP, ACL) with real-time Cisco CLI parsing.',
    problem:
      'Diagnosing multi-protocol network misconfigurations across raw Cisco CLI outputs is slow and error-prone.',
    solution:
      'Parses Cisco IOS configs through 10 deterministic rule checkers (OSPF, VLAN, ARP, ACL) with cited evidence lines.',
    contribution:
      'Engineered the Python/FastAPI CLI parsing pipeline, deterministic rule checks, and diagnostic reporting UI.',
    techStack: ['Python', 'FastAPI', 'Cisco CLI', 'Deterministic AI', 'NetworkX'],
    link: 'https://github.com/AbhijeetGoswami-07/NetSage-AI',
    image: './projects/netsage_home.png',

    color: '#c084fc',
    titleGradient: 'bg-gradient-to-r from-purple-300 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent',
    titleColor: 'text-purple-400',
    taglineColor: 'text-purple-300',
    badgeText: 'text-purple-400',
    badgeBg: 'bg-purple-500/10',
    badgeBorder: 'border-purple-500/25',
    activeTabClass: 'bg-purple-500/15 border-purple-400 text-purple-300 shadow-[0_0_12px_rgba(192,132,252,0.25)]',
    ambientGlow: 'bg-purple-500/15',
    dotColor: 'bg-purple-400',
    buttonStyle: {
      background: 'linear-gradient(123deg, #140224 7%, #6b21a8 37%, #9333ea 72%, #c084fc 100%)',
      boxShadow: '0px 4px 14px rgba(168, 85, 247, 0.4), inset 2px 2px 8px #9333ea',
      outline: '2px solid white',
      outlineOffset: '-2px',
    },
  },
  {
    number: '03',
    name: 'Safar and Saloon',
    category: 'Creative Tech',
    status: 'Completed',
    tagline: 'Vintage Hi-Fi Radio & Audio Synthesis',
    description:
      'Dual-mode retro Hi-Fi radio streaming 150+ curated tracks over 10 vintage FM/AM frequencies with 60 FPS procedural perspective canvas rendering and Web Audio.',
    problem:
      'Standard web audio players rarely deliver tactile analog radio controls or synchronized procedural visuals.',
    solution:
      'Pairs 10 vintage FM/AM channels and 150+ tracks with a 60 FPS perspective canvas renderer and Web Audio API tuning.',
    contribution:
      'Implemented the procedural Canvas scene, Web Audio synthesis/tuning logic, and responsive dial interface.',
    techStack: ['React', 'Web Audio API', 'HTML5 Canvas', '60 FPS Physics'],
    link: 'https://github.com/AbhijeetGoswami-07/Safar-And-Saloon',
    image: './projects/safar_3.png',

    color: '#d4a373',
    titleGradient: 'bg-gradient-to-r from-[#fae1cd] via-[#d4a373] to-[#99582a] bg-clip-text text-transparent',
    titleColor: 'text-[#d4a373]',
    taglineColor: 'text-[#e6ccb2]',
    badgeText: 'text-[#d4a373]',
    badgeBg: 'bg-[#3a1e0f]/35',
    badgeBorder: 'border-[#8c5228]/40',
    activeTabClass: 'bg-[#3a1e0f]/45 border-[#d4a373] text-[#e6ccb2] shadow-[0_0_12px_rgba(212,163,115,0.25)]',
    ambientGlow: 'bg-[#6a3a1d]/20',
    dotColor: 'bg-[#d4a373]',
    buttonStyle: {
      background: 'linear-gradient(123deg, #170b05 7%, #3a1e0f 37%, #6a3a1d 72%, #b67d4e 100%)',
      boxShadow: '0px 4px 14px rgba(182, 125, 78, 0.35), inset 2px 2px 8px #6a3a1d',
      outline: '2px solid white',
      outlineOffset: '-2px',
    },
  },
  {
    number: '04',
    name: 'ReUseHub',
    category: 'Sustainable AI',
    status: 'Completed',
    tagline: 'Circular Economy & Upcycling Platform',
    description:
      'Zero-waste circular economy platform featuring AI product material diagnostics, 5 waste prevention pathways (Repair, Upcycle, Donate), and impact tracking.',
    problem:
      'Reusable items frequently get discarded because owners lack structured repair, upcycling, or donation guidance.',
    solution:
      'Diagnoses item condition with AI analysis and guides users across five circular pathways with impact tracking.',
    contribution:
      'Built the TypeScript/React frontend, diagnostic workflow, Supabase data persistence, and impact dashboard.',
    techStack: ['TypeScript', 'React', 'Supabase', 'AI Diagnostics', 'Eco Engine'],
    link: 'https://github.com/AbhijeetGoswami-07/ReUseHub',
    image: './projects/reusehub_1.png',

    color: '#34d399',
    titleGradient: 'bg-gradient-to-r from-emerald-200 via-emerald-400 to-green-600 bg-clip-text text-transparent',
    titleColor: 'text-emerald-400',
    taglineColor: 'text-emerald-300',
    badgeText: 'text-emerald-400',
    badgeBg: 'bg-[#092e15]/40',
    badgeBorder: 'border-emerald-600/40',
    activeTabClass: 'bg-[#092e15]/50 border-emerald-400 text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.25)]',
    ambientGlow: 'bg-emerald-950/40',
    dotColor: 'bg-emerald-400',
    buttonStyle: {
      background: 'linear-gradient(123deg, #021408 7%, #092e15 37%, #14532d 72%, #22c55e 100%)',
      boxShadow: '0px 4px 14px rgba(34, 197, 94, 0.35), inset 2px 2px 8px #14532d',
      outline: '2px solid white',
      outlineOffset: '-2px',
    },
  },
  {
    number: '05',
    name: 'VoidFiller AI',
    category: 'AI Automation',
    status: 'Completed',
    tagline: 'Zapier for the Un-API-able Web',
    description:
      'Client-side Chrome extension combining a deterministic Jev (<100ms) engine with Gemini Flash multimodal fallback to automate legacy portals, ERPs, and authenticated workflows.',
    problem:
      'Legacy RPA bots break on UI changes, while cloud AI agents are slow, expensive, and fail behind VPNs, 2FA, and CAPTCHAs.',
    solution:
      'Blends System One deterministic routing (Jev) with System Two visual fallback (Gemini Flash) inside the user’s authenticated browser tab, secured by declarative JSON schemas.',
    contribution:
      'Co-built the Jev + Gemini Flash hybrid execution pipeline, Chrome extension architecture, and declarative JSON schema marketplace.',
    techStack: ['Chrome Extension', 'Jev Engine', 'Gemini Flash', 'JSON Schema', 'TypeScript'],
    link: 'https://github.com/AbhijeetGoswami-07',
    image: './projects/netsage_home.png',

    color: '#38bdf8',
    titleGradient: 'bg-gradient-to-r from-sky-300 via-cyan-300 to-indigo-400 bg-clip-text text-transparent',
    titleColor: 'text-sky-400',
    taglineColor: 'text-cyan-300',
    badgeText: 'text-sky-400',
    badgeBg: 'bg-sky-500/10',
    badgeBorder: 'border-sky-500/25',
    activeTabClass: 'bg-sky-500/15 border-sky-400 text-sky-300 shadow-[0_0_12px_rgba(56,189,248,0.25)]',
    ambientGlow: 'bg-sky-500/15',
    dotColor: 'bg-sky-400',
    buttonStyle: {
      background: 'linear-gradient(123deg, #04101e 7%, #0369a1 38%, #0284c7 70%, #38bdf8 100%)',
      boxShadow: '0px 4px 14px rgba(56, 189, 248, 0.35), inset 2px 2px 8px #0284c7',
      outline: '2px solid white',
      outlineOffset: '-2px',
    },
  },
];

export const ProjectsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = React.useState<number>(0);
  const cardSwapRef = React.useRef<{ next: () => void; prev: () => void; goTo: (idx: number) => void } | null>(null);

  const [viewportWidth, setViewportWidth] = React.useState<number>(
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  React.useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const activeProject = SWAP_CARDS[activeIndex] || SWAP_CARDS[0];

  const cardConfig = React.useMemo(() => {
    if (viewportWidth < 640) {

      return {
        width: 320,
        height: 410,
        cardDistance: 30,
        verticalDistance: 40,
        depth: 62,
        skewAmount: 4,
        containerH: 'h-[480px]',
        imgH: 'h-[160px]',
        titleSize: 'text-base',
        taglineSize: 'text-[11px]',
        descSize: 'text-[11px]',
        pillSize: 'text-[9.5px]',
      };
    }
    if (viewportWidth < 1024) {

      return {
        width: 480,
        height: 410,
        cardDistance: 42,
        verticalDistance: 48,
        depth: 76,
        skewAmount: 5,
        containerH: 'h-[530px]',
        imgH: 'h-[195px]',
        titleSize: 'text-lg',
        taglineSize: 'text-xs',
        descSize: 'text-xs',
        pillSize: 'text-[10px]',
      };
    }
    if (viewportWidth < 1360) {

      return {
        width: 480,
        height: 400,
        cardDistance: 42,
        verticalDistance: 48,
        depth: 76,
        skewAmount: 5,
        containerH: 'h-[510px]',
        imgH: 'h-[190px]',
        titleSize: 'text-xl',
        taglineSize: 'text-xs sm:text-sm',
        descSize: 'text-[12.5px]',
        pillSize: 'text-[10.5px]',
      };
    }

    return {
      width: 550,
      height: 430,
      cardDistance: 46,
      verticalDistance: 52,
      depth: 80,
      skewAmount: 5,
      containerH: 'h-[540px]',
      imgH: 'h-[215px]',
      titleSize: 'text-2xl',
      taglineSize: 'text-sm',
      descSize: 'text-[13px]',
      pillSize: 'text-xs',
    };
  }, [viewportWidth]);

  return (
    <section
      id="projects"
      className="relative w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 px-4 sm:px-6 md:px-10 pt-6 sm:pt-8 lg:pt-10 pb-32"
    >
      <div className="max-w-7xl mx-auto flex flex-col items-center">

        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center mb-16 sm:mb-24">

          <div className="lg:col-span-5 flex flex-col items-start text-left w-full">

            <FadeIn delay={0} y={20} className="w-full mb-3 sm:mb-3.5">
              <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-1 block font-mono">
                Featured Engineering • 04 Projects
              </span>
              <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(2.5rem,5.5vw,76px)] text-[#D7E2EA] select-none">
                Project
              </h2>
            </FadeIn>

            <FadeIn delay={0.1} y={20} className="w-full">
              <div className="w-full flex flex-col items-start bg-white/[0.03] border border-white/10 rounded-3xl p-5 sm:p-6 backdrop-blur-md relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]">

                <div className={`absolute top-0 right-0 w-48 h-48 ${activeProject.ambientGlow} rounded-full blur-3xl pointer-events-none -mr-16 -mt-16 transition-colors duration-500`} />

                {/* Top Badge & Timing Indicator */}
                <div className="flex flex-wrap items-center justify-between gap-2 w-full mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full ${activeProject.badgeBg} ${activeProject.badgeText} border ${activeProject.badgeBorder} transition-colors duration-300`}>
                      {activeProject.category}
                    </span>
                    <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                      {activeProject.status}
                    </span>
                    <span className="text-xs font-mono text-[#94a3b8] font-semibold">
                      {activeProject.number} / 04
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#94a3b8]/70 select-none">
                    <span className={`w-1.5 h-1.5 rounded-full ${activeProject.dotColor} animate-pulse transition-colors duration-300`} />
                    <span>Auto 7s</span>
                  </div>
                </div>

                {/* Active Project Title (dynamic font color and rich gradient) */}
                <h3 className={`font-kanit font-black uppercase text-2xl sm:text-3xl md:text-4xl ${activeProject.titleGradient || activeProject.titleColor} tracking-tight leading-tight mb-1.5 transition-colors duration-300`}>
                  {activeProject.name}
                </h3>

                {/* Tagline */}
                <p className={`font-kanit font-medium text-xs sm:text-sm ${activeProject.taglineColor} tracking-wide mb-3 transition-colors duration-300`}>
                  {activeProject.tagline}
                </p>

                {/* Problem / Solution / Contribution Summary */}
                <div className="w-full space-y-2 mb-5 text-xs sm:text-[13px] leading-relaxed font-kanit font-light text-[#D7E2EA]/85 border-l-2 border-white/15 pl-3.5">
                  <p>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 font-semibold mr-1.5">
                      Problem:
                    </span>
                    {activeProject.problem}
                  </p>
                  <p>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 font-semibold mr-1.5">
                      Solution:
                    </span>
                    {activeProject.solution}
                  </p>
                  <p>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-cyan-400 font-semibold mr-1.5">
                      Contribution:
                    </span>
                    {activeProject.contribution}
                  </p>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-6">
                  {activeProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] sm:text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 text-[#D7E2EA]/80 border border-white/10 whitespace-nowrap"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions & Navigation Controls */}
                <div className="flex flex-wrap items-center justify-between gap-3 w-full pt-4 border-t border-white/10">
                  {/* View Project Button (adapted to active project color while matching ContactButton art style) */}
                  <a
                    href={activeProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-btn group relative inline-flex items-center justify-center gap-2 rounded-full text-white font-medium uppercase tracking-widest transition-all duration-300 hover:scale-105 active:scale-95 px-6 py-2.5 sm:px-7 sm:py-3 text-xs sm:text-sm cursor-pointer select-none"
                    style={activeProject.buttonStyle}
                  >
                    <span>View Project</span>
                    <svg
                      className="w-4 h-4 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>

                  {/* Prev / Next Arrows */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => cardSwapRef.current?.prev()}
                      aria-label="Previous Project"
                      className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-[#D7E2EA]/80 flex items-center justify-center transition-colors hover:text-cyan-400 active:scale-95"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => cardSwapRef.current?.next()}
                      aria-label="Next Project"
                      className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-[#D7E2EA]/80 flex items-center justify-center transition-colors hover:text-cyan-400 active:scale-95"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Direct Project Selectors */}
                <div className="grid grid-cols-4 gap-2 w-full mt-4 pt-3 border-t border-white/5">
                  {SWAP_CARDS.map((card, idx) => {
                    const isActive = activeIndex === idx;
                    return (
                      <button
                        key={card.name}
                        type="button"
                        onClick={() => cardSwapRef.current?.goTo(idx)}
                        className={`px-2 py-1.5 rounded-xl border text-left transition-all ${
                          isActive
                            ? card.activeTabClass
                            : 'bg-white/[0.02] border-white/5 text-[#D7E2EA]/50 hover:bg-white/5 hover:text-[#D7E2EA]/85'
                        }`}
                      >
                        <div className="font-mono text-[10px] font-bold block">{card.number}</div>
                        <div className="font-kanit text-[11px] truncate font-medium">{card.name}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column (7 cols on lg/xl): 3D CardSwap Showcase */}
          <div className="lg:col-span-7 flex items-center justify-center relative w-full">
            <FadeIn delay={0.15} y={30} className="w-full flex items-center justify-center">
              <div className={`w-full ${cardConfig.containerH} relative flex items-center justify-center`}>
                <CardSwap
                  ref={cardSwapRef}
                  key={`${cardConfig.width}-${cardConfig.height}`}
                  width={cardConfig.width}
                  height={cardConfig.height}
                  cardDistance={cardConfig.cardDistance}
                  verticalDistance={cardConfig.verticalDistance}
                  depth={cardConfig.depth}
                  skewAmount={cardConfig.skewAmount}
                  delay={7500}
                  pauseOnHover={true}
                  draggable={true}
                  theme="dark"
                  onChange={(idx) => setActiveIndex(idx)}
                >
                  {SWAP_CARDS.map((card) => (
                    <Card key={card.name}>
                      <div className="w-full h-full p-4 sm:p-5 flex flex-col justify-between bg-[#14131A] text-[#f4f4f5] select-none border border-white/10 rounded-[inherit] overflow-hidden shadow-2xl">
                        {/* Card Top bar */}
                        <div className="flex items-center justify-between pb-2.5 border-b border-white/5">
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${card.badgeBg} ${card.badgeText} border ${card.badgeBorder}`}>
                              {card.category}
                            </span>
                            <span className="text-xs text-white/50 font-mono font-semibold">{card.number}</span>
                          </div>
                        </div>

                        {/* Project Image Mockup */}
                        <div className={`relative w-full ${cardConfig.imgH} my-2.5 rounded-xl overflow-hidden border border-white/10 bg-black/60 flex-shrink-0`}>
                          <img
                            src={card.image}
                            alt={`${card.name} project preview`}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover pointer-events-none select-none transition-transform duration-700 hover:scale-105"
                            draggable={false}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                          <div className="absolute bottom-2.5 left-3.5 right-3.5 text-left">
                            <h4 className={`font-bold ${card.titleColor} ${cardConfig.titleSize} tracking-tight drop-shadow-md`}>
                              {card.name}
                            </h4>
                            <p className={`${cardConfig.taglineSize} ${card.taglineColor} font-medium line-clamp-1 drop-shadow-sm`}>
                              {card.tagline}
                            </p>
                          </div>
                        </div>

                        {/* Card Footer: Tech Badges + Swap Hint */}
                        <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/5 mt-auto">
                          <div className="flex flex-wrap items-center gap-1.5 overflow-hidden">
                            {card.techStack.map((tech) => (
                              <span
                                key={tech}
                                className={`${cardConfig.pillSize} font-mono px-2 py-0.5 rounded-md bg-white/5 text-white/75 border border-white/10 whitespace-nowrap`}
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <span className={`flex-shrink-0 flex items-center gap-1 text-xs ${card.titleColor} font-medium`}>
                            <span>Swap</span> ↔
                          </span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </CardSwap>
              </div>
            </FadeIn>
          </div>
        </div>

        {/* More Projects Section */}
        <div className="w-full max-w-5xl mt-16 sm:mt-24 pt-8 flex flex-col items-center">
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
                  <div className="flex flex-wrap items-center gap-2.5 mb-1">
                    <h4 className="font-medium uppercase text-[#D7E2EA] text-lg sm:text-xl md:text-2xl">
                      {item.name}
                    </h4>
                    <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/25">
                      {item.status}
                    </span>
                  </div>
                  <p className="font-light text-sm sm:text-base text-[#D7E2EA] opacity-75 leading-relaxed max-w-3xl">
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
        <div id="contact" className="w-full max-w-4xl mt-28 sm:mt-32 pt-16 sm:pt-20 flex flex-col items-center text-center">
          <FadeIn delay={0} y={30} className="flex flex-col items-center w-full">
            <span className="text-xs uppercase tracking-[0.22em] text-cyan-400 font-semibold font-mono mb-3">
              Get In Touch
            </span>
            <h3 className="hero-heading font-black uppercase text-2xl sm:text-4xl md:text-5xl tracking-tight mb-4 max-w-2xl">
              Have an idea? Let&apos;s build something interesting.
            </h3>
            <p className="font-kanit font-light text-sm sm:text-base text-[#D7E2EA]/75 max-w-xl mb-10 leading-relaxed">
              Open to software development, data science, and AI automation internships, collaborations, and practical technology projects.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
              <ContactButton label="Contact Me" />
              {RESUME_CONFIG.enabled && (
                <a
                  href={RESUME_CONFIG.url}
                  download={RESUME_CONFIG.fileName}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#D7E2EA]/35 text-[#D7E2EA] text-sm font-kanit uppercase tracking-wider hover:bg-[#D7E2EA]/10 transition-colors"
                >
                  {RESUME_CONFIG.label}
                </a>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-8 text-xs sm:text-sm font-medium uppercase tracking-widest text-[#D7E2EA]">
              <a
                href={`mailto:${PROFILE_CONFIG.email}`}
                className="hover:text-cyan-400 transition-colors lowercase sm:uppercase"
              >
                {PROFILE_CONFIG.email}
              </a>
              <span className="opacity-30 hidden sm:inline" aria-hidden="true">•</span>
              <a
                href={PROFILE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400 transition-colors"
              >
                GitHub
              </a>
              <span className="opacity-30 hidden sm:inline" aria-hidden="true">•</span>
              <a
                href={PROFILE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-cyan-400 transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Semantic Footer */}
        <footer className="w-full max-w-6xl mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D7E2EA]/60 font-kanit">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-3 text-center sm:text-left">
            <span className="font-medium text-[#D7E2EA]/85 uppercase tracking-wider">
              © {new Date().getFullYear()} {PROFILE_CONFIG.name}
            </span>
            <span className="hidden sm:inline opacity-40" aria-hidden="true">•</span>
            <span>{PROFILE_CONFIG.title} • {PROFILE_CONFIG.location}</span>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 uppercase tracking-wider text-[11px]">
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors">Experience</a>
            <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills</a>
            <a href="#services" className="hover:text-cyan-400 transition-colors">What I Can Do</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Projects</a>
          </nav>
        </footer>
      </div>
    </section>
  );
};

export default ProjectsSection;
