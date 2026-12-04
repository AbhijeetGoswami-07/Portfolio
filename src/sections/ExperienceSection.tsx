import React from 'react';
import FadeIn from '../components/FadeIn';

interface InternshipItem {
  number: string;
  role: string;
  company: string;
  employmentType: string;
  period: string;
  duration: string;
  location: string;
  programTitle: string;
  description: string;
  skills: string[];
  accentText: string;
  badgeBg: string;
  badgeBorder: string;
  ambientGlow: string;
  dotColor: string;
  hoverBorder: string;
}

const INTERNSHIPS: InternshipItem[] = [
  {
    number: '01',
    role: 'Summer Intern',
    company: 'Edunet Foundation',
    employmentType: 'Internship',
    period: 'Jun 2026 – Sep 2026',
    duration: '4 mos',
    location: 'Remote',
    programTitle: 'Internship Certificate • Emerging Technologies (AICTE & IBM SkillsBuild)',
    description:
      'Completed a 4-week intensive internship in Emerging Technologies conducted by Edunet Foundation in collaboration with AICTE and IBM SkillsBuild, applying applied research and Artificial Intelligence workflows.',
    skills: ['Research Skills', 'Artificial Intelligence (AI)', 'Emerging Technologies', 'IBM SkillsBuild'],
    accentText: 'text-cyan-400',
    badgeBg: 'bg-cyan-500/10',
    badgeBorder: 'border-cyan-500/25',
    ambientGlow: 'bg-cyan-500/15',
    dotColor: 'bg-cyan-400',
    hoverBorder: 'hover:border-cyan-400/40',
  },
  {
    number: '02',
    role: 'Intern',
    company: 'Cisco Networking Academy',
    employmentType: 'Internship',
    period: 'Jun 2026 – Aug 2026',
    duration: '3 mos',
    location: 'Pune City, Maharashtra, India • Remote',
    programTitle: 'Cisco AICTE Virtual Internship Program 2026 – Artificial Intelligence',
    description:
      'Successfully completed the Cisco AICTE Virtual Internship Program 2026 in Artificial Intelligence through Cisco Networking Academy, focusing on structured AI problem solving and modern model workflows.',
    skills: ['Artificial Intelligence (AI)', 'Problem Solving', 'Cisco Networking Academy', 'AICTE'],
    accentText: 'text-purple-400',
    badgeBg: 'bg-purple-500/10',
    badgeBorder: 'border-purple-500/25',
    ambientGlow: 'bg-purple-500/15',
    dotColor: 'bg-purple-400',
    hoverBorder: 'hover:border-purple-400/40',
  },
];

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="relative w-full bg-[#0C0C0C] px-5 sm:px-8 md:px-10 pt-8 sm:pt-12 pb-20 sm:pb-24 select-none border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <FadeIn delay={0} y={35} className="w-full text-center mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-2 block font-mono">
            Industry & Virtual Programs • 02 Internships
          </span>
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(2.8rem,9vw,120px)] text-[#D7E2EA]">
            Experience
          </h2>
          <p className="text-sm sm:text-base text-[#94a3b8] mt-4 max-w-2xl mx-auto font-light leading-relaxed">
            Hands-on engineering internships in Artificial Intelligence and Emerging Technologies in collaboration with AICTE, IBM SkillsBuild, and Cisco Networking Academy.
          </p>
        </FadeIn>

        {/* 2-Column Internship Grid */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {INTERNSHIPS.map((item, idx) => (
            <FadeIn
              key={item.company}
              delay={0.1 + idx * 0.12}
              y={30}
              className="w-full flex"
            >
              <article
                className={`w-full flex flex-col justify-between bg-white/[0.03] border border-white/10 ${item.hoverBorder} rounded-3xl p-6 sm:p-8 backdrop-blur-md relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] transition-colors duration-300`}
              >
                {/* Ambient glow */}
                <div
                  className={`absolute top-0 right-0 w-52 h-52 ${item.ambientGlow} rounded-full blur-3xl pointer-events-none -mr-16 -mt-16`}
                />

                <div>
                  {/* Top Bar: Badge & Timeline */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-xs font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full ${item.badgeBg} ${item.accentText} border ${item.badgeBorder}`}
                      >
                        {item.number} • {item.employmentType}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-mono text-[#94a3b8]">
                      <span className={`w-1.5 h-1.5 rounded-full ${item.dotColor}`} />
                      <span>
                        {item.period} · {item.duration}
                      </span>
                    </div>
                  </div>

                  {/* Role & Company */}
                  <h3 className="font-kanit font-black uppercase text-2xl sm:text-3xl text-white tracking-tight leading-tight">
                    {item.role}
                  </h3>
                  <div className="flex flex-col gap-0.5 mt-1 mb-4">
                    <span className={`font-kanit font-semibold text-base sm:text-lg ${item.accentText}`}>
                      {item.company}
                    </span>
                    <span className="text-xs sm:text-sm font-mono text-[#94a3b8]">
                      {item.location}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="font-kanit font-light text-sm sm:text-base text-[#D7E2EA]/80 leading-relaxed mb-5">
                    {item.description}
                  </p>

                  {/* Program Highlight Strip */}
                  <div className="w-full rounded-2xl bg-white/[0.03] border border-white/10 px-4 py-3 mb-6 flex items-center gap-3">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${item.dotColor}`} />
                    <span className="text-xs sm:text-sm font-medium text-[#D7E2EA]/90">
                      {item.programTitle}
                    </span>
                  </div>
                </div>

                {/* Skills Pills */}
                <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/10">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[11px] sm:text-xs font-mono px-2.5 py-1 rounded-md bg-white/5 text-[#D7E2EA]/80 border border-white/10 whitespace-nowrap"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
