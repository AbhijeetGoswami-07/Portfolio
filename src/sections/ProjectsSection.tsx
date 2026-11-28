import React from 'react';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import ContactButton from '../components/ContactButton';
import CardSwap, { Card } from '../components/CardSwap';

interface MoreProjectItem {
  name: string;
  description: string;
  link?: string;
}

const MORE_PROJECTS: MoreProjectItem[] = [
  {
    name: 'Floating Waste Collector',
    description:
      'Autonomous solution for water body cleanup using integrated hardware-software logic.',
  },
];

const SWAP_CARDS = [
  {
    number: '01',
    name: 'CampusNet',
    category: 'Full Stack',
    tagline: 'Pune Student Accommodation & Living Radar',
    description:
      'Verified Pune student accommodation platform with zero brokerage. Features verified campus radius radar, transparent expense calculators, and roommate matching.',
    techStack: ['React', 'Node.js', 'Supabase', 'Leaflet Map', 'Tailwind'],
    link: 'https://github.com/AbhijeetGoswami-07/CampusNet',
    image: './projects/campusnet_home.png',
    // 01 -> Cyan (#22d3ee) matching 93.6% in stats
    color: '#22d3ee',
    titleColor: 'text-cyan-400',
    taglineColor: 'text-cyan-300',
    badgeText: 'text-cyan-400',
    badgeBg: 'bg-cyan-500/10',
    badgeBorder: 'border-cyan-500/25',
    activeTabClass: 'bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.25)]',
    ambientGlow: 'bg-cyan-500/15',
    dotColor: 'bg-cyan-400',
  },
  {
    number: '02',
    name: 'NetSage-AI',
    category: 'Network AI',
    tagline: 'Enterprise Cisco CLI Parser & Rule Engine',
    description:
      'Evidence-backed enterprise network diagnostic assistant. Validates 10 deterministic protocol checkers (OSPF, VLAN, ARP, ACL) with real-time Cisco CLI parsing.',
    techStack: ['Python', 'FastAPI', 'Cisco CLI', 'Deterministic AI', 'NetworkX'],
    link: 'https://github.com/AbhijeetGoswami-07/NetSage-AI',
    image: './projects/netsage_home.png',
    // 02 -> Purple (#c084fc) matching 82.5% in stats
    color: '#c084fc',
    titleColor: 'text-purple-400',
    taglineColor: 'text-purple-300',
    badgeText: 'text-purple-400',
    badgeBg: 'bg-purple-500/10',
    badgeBorder: 'border-purple-500/25',
    activeTabClass: 'bg-purple-500/15 border-purple-400 text-purple-300 shadow-[0_0_12px_rgba(192,132,252,0.25)]',
    ambientGlow: 'bg-purple-500/15',
    dotColor: 'bg-purple-400',
  },
  {
    number: '03',
    name: 'Safar and Saloon',
    category: 'Creative Tech',
    tagline: 'Vintage Hi-Fi Radio & Audio Synthesis',
    description:
      'Dual-mode retro Hi-Fi radio streaming 150+ curated tracks over 10 vintage FM/AM frequencies with 60 FPS procedural perspective canvas rendering and Web Audio.',
    techStack: ['React', 'Web Audio API', 'HTML5 Canvas', '60 FPS Physics'],
    link: 'https://github.com/AbhijeetGoswami-07/Safar-And-Saloon',
    image: './projects/safar_3.png',
    // 03 -> Pink (#f472b6) matching 282+ in stats
    color: '#f472b6',
    titleColor: 'text-pink-400',
    taglineColor: 'text-pink-300',
    badgeText: 'text-pink-400',
    badgeBg: 'bg-pink-500/10',
    badgeBorder: 'border-pink-500/25',
    activeTabClass: 'bg-pink-500/15 border-pink-400 text-pink-300 shadow-[0_0_12px_rgba(244,114,182,0.25)]',
    ambientGlow: 'bg-pink-500/15',
    dotColor: 'bg-pink-400',
  },
  {
    number: '04',
    name: 'ReUseHub',
    category: 'Sustainable AI',
    tagline: 'Circular Economy & Upcycling Platform',
    description:
      'Zero-waste circular economy platform featuring AI product material diagnostics, 5 waste prevention pathways (Repair, Upcycle, Donate), and impact tracking.',
    techStack: ['TypeScript', 'React', 'Supabase', 'AI Diagnostics', 'Eco Engine'],
    link: 'https://github.com/AbhijeetGoswami-07/ReUseHub',
    image: './projects/reusehub_1.png',
    // 04 -> Emerald (#34d399) matching 5+ in stats
    color: '#34d399',
    titleColor: 'text-emerald-400',
    taglineColor: 'text-emerald-300',
    badgeText: 'text-emerald-400',
    badgeBg: 'bg-emerald-500/10',
    badgeBorder: 'border-emerald-500/25',
    activeTabClass: 'bg-emerald-500/15 border-emerald-400 text-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.25)]',
    ambientGlow: 'bg-emerald-500/15',
    dotColor: 'bg-emerald-400',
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
      // Mobile (e.g. 375px)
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
      // Tablet (640px - 1023px)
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
      // Standard Desktop (1024px - 1359px)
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
    // Wide Desktop (>= 1360px)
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
        {/* 2-Column Responsive Layout: Left Project Details & Title, Right 3D CardSwap */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center mb-16 sm:mb-24">
          {/* Left Column (5 cols on lg/xl): Project Title, Active Details & Controls */}
          <div className="lg:col-span-5 flex flex-col items-start text-left w-full">
            {/* Section Heading positioned closer to top */}
            <FadeIn delay={0} y={20} className="w-full mb-3 sm:mb-3.5">
              <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-1 block font-mono">
                Featured Engineering • 04 Projects
              </span>
              <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(2.5rem,5.5vw,76px)] text-[#D7E2EA] select-none">
                Project
              </h2>
            </FadeIn>

            {/* Active Project Details Card */}
            <FadeIn delay={0.1} y={20} className="w-full">
              <div className="w-full flex flex-col items-start bg-white/[0.03] border border-white/10 rounded-3xl p-5 sm:p-6 backdrop-blur-md relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                {/* Dynamic project ambient glow */}
                <div className={`absolute top-0 right-0 w-48 h-48 ${activeProject.ambientGlow} rounded-full blur-3xl pointer-events-none -mr-16 -mt-16 transition-colors duration-500`} />

                {/* Top Badge & Timing Indicator */}
                <div className="flex items-center justify-between w-full mb-3">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full ${activeProject.badgeBg} ${activeProject.badgeText} border ${activeProject.badgeBorder} transition-colors duration-300`}>
                      {activeProject.category}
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

                {/* Active Project Title (dynamic font color from 1st image: Cyan, Purple, Pink, Emerald) */}
                <h3 className={`font-kanit font-black uppercase text-2xl sm:text-3xl md:text-4xl ${activeProject.titleColor} tracking-tight leading-tight mb-1.5 transition-colors duration-300`}>
                  {activeProject.name}
                </h3>

                {/* Tagline */}
                <p className={`font-kanit font-medium text-xs sm:text-sm ${activeProject.taglineColor} tracking-wide mb-3 transition-colors duration-300`}>
                  {activeProject.tagline}
                </p>

                {/* Full Detailed Description */}
                <p className="font-kanit font-light text-xs sm:text-sm text-[#D7E2EA]/80 leading-relaxed mb-5">
                  {activeProject.description}
                </p>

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
                  {/* View Project Button (ContactButton gradient & animation from 2nd image) */}
                  <a
                    href={activeProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-btn group relative inline-flex items-center justify-center gap-2 rounded-full text-white font-medium uppercase tracking-widest transition-transform duration-300 hover:scale-105 active:scale-95 px-6 py-2.5 sm:px-7 sm:py-3 text-xs sm:text-sm cursor-pointer select-none"
                    style={{
                      background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                      boxShadow: '0px 4px 14px rgba(181, 1, 167, 0.35), inset 2px 2px 8px #7721B1',
                      outline: '2px solid white',
                      outlineOffset: '-2px',
                    }}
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
                          <a
                            href={card.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="group relative inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-white uppercase tracking-wider px-3.5 py-1 rounded-full transition-transform duration-300 hover:scale-105 active:scale-95 select-none"
                            style={{
                              background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                              boxShadow: '0px 2px 8px rgba(181, 1, 167, 0.3), inset 1px 1px 4px #7721B1',
                              outline: '1.5px solid white',
                              outlineOffset: '-1.5px',
                            }}
                          >
                            <span>View Project</span>
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                              />
                            </svg>
                          </a>
                        </div>

                        {/* Project Image Mockup */}
                        <div className={`relative w-full ${cardConfig.imgH} my-2.5 rounded-xl overflow-hidden border border-white/10 bg-black/60 flex-shrink-0`}>
                          <img
                            src={card.image}
                            alt={card.name}
                            className="w-full h-full object-cover pointer-events-none select-none transition-transform duration-700 hover:scale-105"
                            draggable={false}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                          <div className="absolute bottom-2.5 left-3.5 right-3.5 text-left">
                            <h4 className={`font-bold text-white ${cardConfig.titleSize} tracking-tight drop-shadow-md`}>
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
