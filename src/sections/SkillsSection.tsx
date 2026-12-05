import React from 'react';
import { Bot, Code2, Database, Globe, Wrench } from 'lucide-react';
import FadeIn from '../components/FadeIn';

interface SkillCategory {
  number: string;
  title: string;
  summary: string;
  skills: string[];
  icon: React.ComponentType<{ className?: string }>;
  accentText: string;
  hoverBorder: string;
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    number: '01',
    title: 'Programming',
    summary: 'Core languages for algorithmic problem solving, scripting, and application logic.',
    skills: ['C++', 'Python', 'JavaScript'],
    icon: Code2,
    accentText: 'text-cyan-400',
    hoverBorder: 'hover:border-cyan-400/35',
  },
  {
    number: '02',
    title: 'Web Development',
    summary: 'Component-driven interfaces, type-safe frontend state, and responsive styling.',
    skills: ['React', 'TypeScript', 'Tailwind CSS'],
    icon: Globe,
    accentText: 'text-sky-400',
    hoverBorder: 'hover:border-sky-400/35',
  },
  {
    number: '03',
    title: 'Data Science',
    summary: 'Querying structured data, exploratory analysis, and clear visual storytelling.',
    skills: ['Python', 'SQL', 'Data Analysis', 'Data Visualization'],
    icon: Database,
    accentText: 'text-purple-400',
    hoverBorder: 'hover:border-purple-400/35',
  },
  {
    number: '04',
    title: 'AI & Automation',
    summary: 'Practical LLM integrations, deterministic checks, and automated browser workflows.',
    skills: ['Gemini', 'Browser Automation', 'AI-Powered Workflows'],
    icon: Bot,
    accentText: 'text-emerald-400',
    hoverBorder: 'hover:border-emerald-400/35',
  },
  {
    number: '05',
    title: 'Tools',
    summary: 'Version control, collaborative workflows, and daily development environment.',
    skills: ['Git', 'GitHub', 'VS Code'],
    icon: Wrench,
    accentText: 'text-amber-400',
    hoverBorder: 'hover:border-amber-400/35',
  },
];

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="relative w-full bg-[#0C0C0C] border-t border-white/10 px-5 sm:px-8 md:px-10 py-20 sm:py-24 select-none"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <FadeIn delay={0} y={35} className="w-full text-center mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold mb-2 block font-mono">
            Technical Stack • 05 Areas
          </span>
          <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(2.8rem,9vw,120px)] text-[#D7E2EA]">
            Skills
          </h2>
          <p className="text-sm sm:text-base text-[#94a3b8] mt-4 max-w-2xl mx-auto font-light leading-relaxed">
            Core languages, frameworks, data tools, and automation workflows I actively use to build projects.
          </p>
        </FadeIn>

        {/* Categorized Skills Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = category.icon;
            return (
              <FadeIn
                key={category.number}
                delay={0.05 + idx * 0.07}
                y={24}
                className={`w-full flex ${idx === 4 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              >
                <article
                  className={`w-full flex flex-col justify-between bg-white/[0.025] border border-white/10 ${category.hoverBorder} rounded-3xl p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 shadow-[0_14px_38px_rgba(0,0,0,0.45)]`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center">
                        <Icon className={`w-5 h-5 ${category.accentText}`} />
                      </div>
                      <span className="text-xs font-mono text-[#94a3b8] font-semibold tracking-widest">
                        {category.number}
                      </span>
                    </div>

                    <h3 className="font-kanit font-bold uppercase text-lg sm:text-xl text-[#D7E2EA] tracking-tight mb-1.5">
                      {category.title}
                    </h3>
                    <p className="font-kanit font-light text-xs sm:text-sm text-[#94a3b8] leading-relaxed mb-5">
                      {category.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-mono px-3 py-1.5 rounded-lg bg-white/[0.04] text-[#D7E2EA]/90 border border-white/10 whitespace-nowrap"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
