import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import FadeIn from './FadeIn';

const NAV_ITEMS = [
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'What I Do', href: '#services', id: 'services' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

export const Navbar: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="w-full z-30 relative">
      <FadeIn delay={0} y={-20} className="w-full">
        <nav
          aria-label="Primary Navigation"
          className="w-full flex items-center justify-between px-4 sm:px-6 md:px-10 pt-5 md:pt-8"
        >
          {/* Desktop / Tablet horizontal nav */}
          <div className="hidden md:flex w-full items-center justify-between gap-4">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleScroll(e, item.href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`font-medium uppercase tracking-wider text-base lg:text-[1.25rem] transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'text-cyan-400'
                      : 'text-[#D7E2EA] hover:opacity-70'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </div>

          {/* Mobile compact bar + toggle */}
          <div className="flex md:hidden w-full items-center justify-between">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setMobileOpen(false);
              }}
              className="text-[#D7E2EA] font-bold uppercase tracking-wider text-sm"
            >
              Abhijeet<span className="text-cyan-400">.</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="p-2 rounded-xl bg-white/5 border border-white/10 text-[#D7E2EA] hover:bg-white/10 transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            id="mobile-nav-menu"
            className="md:hidden mx-4 mt-3 p-4 rounded-2xl bg-[#14141A]/95 border border-white/10 backdrop-blur-md shadow-2xl flex flex-col gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleScroll(e, item.href)}
                  className={`px-3 py-2.5 rounded-xl font-medium uppercase tracking-wider text-sm transition-colors ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                      : 'text-[#D7E2EA] hover:bg-white/5'
                  }`}
                >
                  {item.name}
                </a>
              );
            })}
          </div>
        )}
      </FadeIn>
    </header>
  );
};

export default Navbar;
