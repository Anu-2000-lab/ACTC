import { Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PHONE_DISPLAY, PHONE_HREF } from '../data/courses';
import { LogoMark } from './LogoMark';

interface NavbarProps {
  onBookDemo: () => void;
}

const NAV_LINKS = [
  { label: 'Courses', href: '#courses' },
  { label: 'Career Tracks', href: '#hero-finder' },
  { label: 'Why ACTC', href: '#advantage' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit Campus', href: '#campus' },
];

export function Navbar({ onBookDemo }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      {/* Top Announcement Bar (scrolls away naturally to protect mobile sticky cap) */}
      <div className="bg-[#080F23] text-slate-200 border-b border-white/10 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <p className="font-normal tracking-wide text-slate-300 leading-snug">
            Admissions Open for 2026 Batches
            <span className="mx-2 text-slate-500" aria-hidden="true">
              |
            </span>
            Flexible Morning &amp; Evening Timings
            <span className="hidden sm:inline mx-2 text-slate-500" aria-hidden="true">
              |
            </span>
            <span className="hidden sm:inline">
              Free Career Counseling at Hari Nagar Ashram
            </span>
          </p>
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#F59E0B] hover:text-amber-300 transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Call {PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>

      {/* Sticky 3-Zone Glassmorphism Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-200 border-b ${
          scrolled
            ? 'bg-[#0B132B]/90 backdrop-blur-md border-white/12 py-2.5 shadow-lg shadow-[#0B132B]/15'
            : 'bg-[#0B132B] border-white/10 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark (single-line, no subtitle clutter) */}
          <a
            href="#top"
            className="inline-flex items-center gap-3 text-white font-display font-bold text-base sm:text-lg tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded-md"
          >
            <LogoMark className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
            <span>ACTC Computer Education</span>
          </a>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#2563EB] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Drawer Button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onBookDemo}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-[#2563EB] hover:bg-blue-500 active:scale-[0.98] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Book Free Demo
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-200 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-200 ease-out ${
            mobileOpen ? 'max-h-96 opacity-100 border-t border-white/10 mt-2.5' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-1 bg-[#0B132B]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="py-2.5 px-3 rounded-lg text-sm font-medium text-slate-200 hover:text-white hover:bg-white/8 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 mt-2 border-t border-white/10 grid grid-cols-2 gap-3">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border border-white/20 text-xs font-mono font-medium text-slate-100 hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>{PHONE_DISPLAY}</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onBookDemo();
                }}
                className="inline-flex items-center justify-center py-2.5 px-3 rounded-lg bg-[#2563EB] hover:bg-blue-500 text-xs font-semibold text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                Book Free Demo
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
