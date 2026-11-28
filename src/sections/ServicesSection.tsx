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
    name: 'Data Science & Analytics',
    description: 'Transforming complex datasets into actionable precision models, predictive analytics, and automated reporting pipelines using Python and structured SQL.',
  },
  {
    number: '02',
    name: 'Full Stack Engineering',
    description: 'Building modern, high-performance web applications with React, TypeScript, Vite, Supabase, and Tailwind CSS with robust data synchronization and intuitive UX.',
  },
  {
    number: '03',
    name: 'Network AI & Verification',
    description: 'Designing deterministic rule checkers (OSPF, VLAN, ARP, ACL), real-time Cisco CLI parsing engines, and human-governed verification pipelines.',
  },
  {
    number: '04',
    name: 'Creative Web & Audio Systems',
    description: 'Developing immersive browser platforms featuring 60 FPS procedural perspective canvas rendering, Web Audio API sound synthesis, and interactive WebGL meshes.',
  },
  {
    number: '05',
    name: 'Autonomous Hardware Logic',
    description: 'Engineering integrated hardware-software logic for autonomous water body cleanup collectors, sensor arrays, and embedded microcontrollers.',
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
            Technical Capabilities
          </span>
          <h2 className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight text-[clamp(3rem,12vw,160px)] mb-16 sm:mb-20 md:mb-28">
            Services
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
                <div className="flex flex-col gap-2 max-w-2xl">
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
