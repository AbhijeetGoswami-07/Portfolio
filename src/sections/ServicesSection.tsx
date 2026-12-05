import React from 'react';
import FadeIn from '../components/FadeIn';

interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: 'Web Development',
    description:
      'Building modern, responsive and interactive web experiences using modern frontend technologies.',
  },
  {
    number: '02',
    name: 'AI & Automation',
    description:
      'Exploring AI-powered tools and automating repetitive tasks to create smarter workflows.',
  },
  {
    number: '03',
    name: 'Data Science',
    description:
      'Analyzing data, discovering patterns and transforming information into meaningful insights.',
  },
  {
    number: '04',
    name: 'Problem Solving',
    description:
      'Solving programming challenges and turning ideas into practical technology projects.',
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="relative w-full bg-[#FFFFFF] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 z-0"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <FadeIn delay={0} y={40} className="w-full">
          <span className="text-xs uppercase tracking-widest text-[#0C0C0C]/60 font-semibold mb-2 block text-center">
            Turning ideas into reality.
          </span>
          <h2 className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight text-[clamp(2.5rem,8.5vw,112px)] mb-16 sm:mb-20 md:mb-28">
            What I Can Do
          </h2>
        </FadeIn>

        {/* Vertical Services List */}
        <div className="w-full flex flex-col">
          {SERVICES.map((service, index) => (
            <FadeIn
              key={service.number}
              delay={index * 0.1}
              y={30}
              className={`w-full py-8 sm:py-10 md:py-12 ${
                index !== 0 ? 'border-t border-[#0C0C0C]/15' : ''
              }`}
            >
              <div className="w-full flex flex-col md:flex-row md:items-center justify-between gap-6 md:gap-12">
                {/* Huge Number */}
                <span className="font-black text-[#0C0C0C] leading-none text-[clamp(3rem,10vw,140px)] select-none">
                  {service.number}
                </span>

                {/* Name & Description */}
                <div className="flex flex-col gap-2 w-full max-w-2xl">
                  <h3 className="font-medium uppercase text-[#0C0C0C] text-[clamp(1rem,2.2vw,2.1rem)]">
                    {service.name}
                  </h3>
                  <p className="font-light leading-relaxed text-[#0C0C0C] opacity-60 text-[clamp(0.85rem,1.6vw,1.25rem)]">
                    {service.description}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
