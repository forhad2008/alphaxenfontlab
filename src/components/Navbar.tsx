import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Sparkles, ChevronDown } from 'lucide-react';
import { FOUNDRY_COLLECTION_URL } from '../data/typefacesData';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'typefaces', label: 'Typefaces', hasDropdown: true },
  { id: 'foundry', label: 'Foundry' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = ['contact', 'foundry', 'philosophy', 'typefaces', 'about', 'home'];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(id === 'philosophy' ? 'about' : id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024 && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    if (!mobileOpen) {
      return () => window.removeEventListener('resize', onResize);
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    setActiveSection(id);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#04030a]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.85)] py-2.5 sm:py-3'
          : 'bg-[#04030a]/40 backdrop-blur-md sm:bg-transparent py-3 sm:py-5 border-b border-white/5 sm:border-transparent'
      }`}
    >
      <div className="max-w-[1536px] mx-auto px-4 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
        {/* Left: Sliced "A" Logo Mark + Divider + ALPHAXEN FONT LAB */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="flex items-center gap-2.5 sm:gap-3 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3b82f6]"
        >
          {/* Custom Geometric Alphaxen "A" Icon */}
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center transition-transform group-hover:scale-105">
            <svg
              className="w-6 h-6 sm:w-7 sm:h-7 text-white"
              viewBox="0 0 32 32"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M16 3L2 29H8.8L12 22.5H20L23.2 29H30L16 3ZM13.8 18L16 13.2L18.2 18H13.8Z" />
            </svg>
          </div>

          <div className="h-4 sm:h-5 w-px bg-white/20" />

          <span className="font-display font-extrabold tracking-[0.14em] sm:tracking-[0.16em] text-[11px] sm:text-sm text-white uppercase whitespace-nowrap group-hover:text-[#93c5fd] transition-colors">
            ALPHAXEN FONT LAB
          </span>
        </a>

        {/* Center: Floating Pill Dock Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 px-7 py-2 rounded-full border border-white/15 bg-black/45 backdrop-blur-md text-[13px] font-medium text-slate-300 shadow-[0_4px_24px_rgba(0,0,0,0.5)]"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`relative py-1 whitespace-nowrap transition-colors duration-150 inline-flex items-center gap-1 cursor-pointer focus-visible:outline-none ${
                  isActive ? 'text-white font-semibold' : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                {link.hasDropdown && (
                  <ChevronDown className="w-3 h-3 text-slate-400 opacity-70" aria-hidden="true" />
                )}
                {isActive && (
                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-5 h-[2px] rounded-full bg-[#60a5fa] shadow-[0_0_8px_#3b82f6]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Pill CTA Button & Mobile Menu Trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href={FOUNDRY_COLLECTION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 bg-gradient-to-r from-blue-600/35 via-indigo-600/25 to-purple-600/35 hover:border-white/40 text-xs font-semibold text-white shadow-[0_0_24px_rgba(59,130,246,0.3)] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#93c5fd]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#93c5fd]" aria-hidden="true" />
            <span>MyFonts Foundry</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-slate-300" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/20 bg-black/60 text-slate-200 hover:text-white hover:border-white/40 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!mobileOpen}
        className={`lg:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
          mobileOpen
            ? 'grid-rows-[1fr] opacity-100'
            : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <nav
            aria-label="Mobile navigation"
            className="bg-[#05040d]/98 backdrop-blur-2xl border-b border-white/12 px-5 py-5 max-h-[calc(100dvh-4.5rem)] overflow-y-auto"
          >
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`px-3 py-3 rounded-xl text-base font-medium transition-colors flex items-center justify-between min-h-[48px] ${
                      isActive
                        ? 'bg-[#3b82f6]/15 text-white font-semibold border border-[#3b82f6]/40'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-[#60a5fa] shadow-[0_0_8px_#3b82f6]" />
                    )}
                  </a>
                );
              })}

              <div className="pt-4 mt-2 border-t border-white/10 space-y-3">
                <a
                  href={FOUNDRY_COLLECTION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={mobileOpen ? 0 : -1}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl border border-white/25 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-sm font-semibold text-white shadow-[0_0_25px_rgba(59,130,246,0.4)]"
                >
                  <Sparkles className="w-4 h-4 text-white" />
                  <span>Explore MyFonts Foundry</span>
                  <ArrowUpRight className="w-4 h-4 text-white/80" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <a
                    href="https://wa.me/8801342900364"
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={mobileOpen ? 0 : -1}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-white/12 bg-white/[0.03] text-slate-300 hover:text-white"
                  >
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href="mailto:forhadalpha08@gmail.com"
                    tabIndex={mobileOpen ? 0 : -1}
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-lg border border-white/12 bg-white/[0.03] text-slate-300 hover:text-white"
                  >
                    <span>Email Studio</span>
                  </a>
                </div>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};
