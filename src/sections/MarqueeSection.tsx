import React, { useEffect, useRef, useState } from 'react';

const ROW1_IMAGES = [
  'https://raw.githubusercontent.com/AbhijeetGoswami-07/portfolio/main/public/projects/campusnet_1.png',
  'https://raw.githubusercontent.com/AbhijeetGoswami-07/portfolio/main/public/projects/campusnet_2.png',
  'https://raw.githubusercontent.com/AbhijeetGoswami-07/portfolio/main/public/projects/campusnet_3.png',
  'https://raw.githubusercontent.com/AbhijeetGoswami-07/portfolio/main/public/projects/netsage_1.png',
  'https://raw.githubusercontent.com/AbhijeetGoswami-07/portfolio/main/public/projects/netsage_2.png',
];

const ROW2_IMAGES = [
  'https://raw.githubusercontent.com/AbhijeetGoswami-07/portfolio/main/public/projects/netsage_3.png',
  'https://raw.githubusercontent.com/AbhijeetGoswami-07/portfolio/main/public/projects/safar_1.png',
  'https://raw.githubusercontent.com/AbhijeetGoswami-07/portfolio/main/public/projects/safar_2.png',
  'https://raw.githubusercontent.com/AbhijeetGoswami-07/portfolio/main/public/projects/safar_3.png',
];

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      const calculated = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(calculated);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Row 1: first 5 images tripled
  const row1Tripled = [...ROW1_IMAGES, ...ROW1_IMAGES, ...ROW1_IMAGES];

  // Row 2: remaining 4 images tripled
  const row2Tripled = [...ROW2_IMAGES, ...ROW2_IMAGES, ...ROW2_IMAGES];

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden select-none"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: Moves RIGHT on scroll: translateX(offset - 200) */}
        <div
          className="flex gap-3 whitespace-nowrap"
          style={{
            transform: `translateX(${offset - 200}px)`,
            willChange: 'transform',
          }}
        >
          {row1Tripled.map((url, index) => {
            const fileName = url.substring(url.lastIndexOf('/') + 1);
            return (
              <div
                key={`row1-${index}`}
                className="w-[420px] h-[270px] flex-shrink-0 rounded-2xl overflow-hidden bg-neutral-900 border border-white/5"
              >
                <img
                  src={url}
                  alt={`Project Preview ${index + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = `./projects/${fileName}`;
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Row 2: Moves LEFT on scroll: translateX(-(offset - 200)) */}
        <div
          className="flex gap-3 whitespace-nowrap"
          style={{
            transform: `translateX(${-(offset - 200)}px)`,
            willChange: 'transform',
          }}
        >
          {row2Tripled.map((url, index) => {
            const fileName = url.substring(url.lastIndexOf('/') + 1);
            return (
              <div
                key={`row2-${index}`}
                className="w-[420px] h-[270px] flex-shrink-0 rounded-2xl overflow-hidden bg-neutral-900 border border-white/5"
              >
                <img
                  src={url}
                  alt={`Project Preview ${index + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = `./projects/${fileName}`;
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MarqueeSection;
