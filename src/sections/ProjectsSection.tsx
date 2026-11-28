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
  },
];

export const ProjectsSection: React.FC = () => {
  const [viewportWidth, setViewportWidth] = React.useState<number>(
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  React.useEffect(() => {
    const handleResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const cardConfig = React.useMemo(() => {
    if (viewportWidth < 640) {
      // Mobile (e.g. 375px)
      return {
        width: 325,
        height: 420,
        cardDistance: 32,
        verticalDistance: 44,
        depth: 65,
        skewAmount: 4,
        containerH: 'h-[500px]',
        imgH: 'h-[145px]',
        titleSize: 'text-base',
        taglineSize: 'text-[11px]',
        descSize: 'text-[11px]',
        pillSize: 'text-[9.5px]',
      };
    }
    if (viewportWidth < 1024) {
      // Tablet / small laptop (640px - 1023px)
      return {
        width: 520,
        height: 420,
        cardDistance: 46,
        verticalDistance: 54,
        depth: 80,
        skewAmount: 5,
        containerH: 'h-[580px]',
        imgH: 'h-[190px]',
        titleSize: 'text-lg',
        taglineSize: 'text-xs',
        descSize: 'text-xs',
        pillSize: 'text-[10px]',
      };
    }
    if (viewportWidth < 1400) {
      // Standard Desktop (1024px - 1399px)
      return {
        width: 680,
        height: 480,
        cardDistance: 60,
        verticalDistance: 66,
        depth: 92,
        skewAmount: 6,
        containerH: 'h-[660px]',
        imgH: 'h-[235px]',
        titleSize: 'text-2xl',
        taglineSize: 'text-xs sm:text-sm',
        descSize: 'text-[13px]',
        pillSize: 'text-[11px]',
      };
    }
    // Wide Desktop (>= 1400px - matching large screens)
    return {
      width: 760,
      height: 520,
      cardDistance: 68,
      verticalDistance: 72,
      depth: 96,
      skewAmount: 6,
      containerH: 'h-[720px]',
      imgH: 'h-[265px]',
      titleSize: 'text-2xl sm:text-3xl',
      taglineSize: 'text-sm',
      descSize: 'text-sm',
      pillSize: 'text-xs',
    };
  }, [viewportWidth]);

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
        <FadeIn delay={0.1} y={30} className="w-full flex flex-col items-center mb-20 sm:mb-28 md:mb-36">
          <div className="inline-flex items-center gap-2 mb-6 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-[#D7E2EA]/70 select-none">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono uppercase tracking-wider text-[11px] text-cyan-300">
              Interactive 3D Deck • Drag, fling, or click to swap
            </span>
          </div>

          <div className={`w-full max-w-6xl ${cardConfig.containerH} relative flex items-center justify-center`}>
            <CardSwap
              key={`${cardConfig.width}-${cardConfig.height}`}
              width={cardConfig.width}
              height={cardConfig.height}
              cardDistance={cardConfig.cardDistance}
              verticalDistance={cardConfig.verticalDistance}
              depth={cardConfig.depth}
              skewAmount={cardConfig.skewAmount}
              delay={4500}
              pauseOnHover={true}
              draggable={true}
              theme="dark"
            >
              {SWAP_CARDS.map((card) => (
                <Card key={card.name}>
                  <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-[#14131A] text-[#f4f4f5] select-none border border-white/10 rounded-[inherit] overflow-hidden shadow-2xl">
                    {/* Card Top bar */}
                    <div className="flex items-center justify-between pb-3 border-b border-white/5">
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                          {card.category}
                        </span>
                        <span className="text-sm text-white/50 font-mono font-semibold">{card.number}</span>
                      </div>
                      <a
                        href={card.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white/80 hover:text-white transition-colors bg-white/5 hover:bg-white/15 px-3.5 py-1.5 rounded-full border border-white/10"
                      >
                        <span>View Project</span>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>

                    {/* Project Image Mockup */}
                    <div className={`relative w-full ${cardConfig.imgH} my-3 rounded-xl overflow-hidden border border-white/10 bg-black/60 flex-shrink-0`}>
                      <img
                        src={card.image}
                        alt={card.name}
                        className="w-full h-full object-cover pointer-events-none select-none transition-transform duration-700 hover:scale-105"
                        draggable={false}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-4 right-4 text-left">
                        <h4 className={`font-bold text-white ${cardConfig.titleSize} tracking-tight drop-shadow-md`}>
                          {card.name}
                        </h4>
                        <p className={`${cardConfig.taglineSize} text-cyan-300 font-medium line-clamp-1 drop-shadow-sm`}>
                          {card.tagline}
                        </p>
                      </div>
                    </div>

                    {/* Project Description */}
                    <p className={`${cardConfig.descSize} text-[#D7E2EA]/85 leading-relaxed text-left my-2 font-light`}>
                      {card.description}
                    </p>

                    {/* Card Footer: Tech Badges + Drag Hint */}
                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/5 mt-auto">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 overflow-hidden">
                        {card.techStack.map((tech) => (
                          <span
                            key={tech}
                            className={`${cardConfig.pillSize} font-mono px-2.5 py-1 rounded-md bg-white/5 text-white/75 border border-white/10 whitespace-nowrap`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <span className="flex-shrink-0 flex items-center gap-1.5 text-xs text-cyan-400 font-medium">
                        <span>Swap</span> ↔
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </CardSwap>
          </div>
        </FadeIn>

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
