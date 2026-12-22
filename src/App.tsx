import {useCallback, useEffect, useRef, useState} from 'react';
import {ExternalLink, Menu, MessageCircle, X} from 'lucide-react';
import type {PageId} from './components/PageHeader';
import {SampleNotesModal} from './components/SampleNotesModal';
import {ContactPage} from './pages/ContactPage';
import {CoursesPage} from './pages/CoursesPage';
import {HERO_REVEAL_IMAGE, HomePage} from './pages/HomePage';
import {MethodPage} from './pages/MethodPage';
import {PartnerPage} from './pages/PartnerPage';
import {QuizPage} from './pages/QuizPage';
import {ResultsPage} from './pages/ResultsPage';
import {
  buildWhatsAppUrl,
  type FontProduct,
  FOUNDRY_DIRECTOR,
  FOUNDRY_EMAIL,
  FOUNDRY_NAME,
  FOUNDRY_URL,
  THEME_STORAGE_KEY,
  TOP_16_FONTS,
  WHATSAPP_NUMBER_DISPLAY,
} from './data/foundryData';

const NAV_ITEMS: {label: string; page: PageId; hash: string}[] = [
  {label: 'Fonts', page: 'fonts', hash: '#/fonts'},
  {label: 'Showcase', page: 'showcase', hash: '#/showcase'},
  {label: 'Quiz', page: 'quiz', hash: '#/quiz'},
  {label: 'Licensing', page: 'licensing', hash: '#/licensing'},
  {label: 'Contact', page: 'contact', hash: '#/contact'},
];

const PAGE_HASH_MAP: Record<PageId, string> = {
  home: '#/',
  fonts: '#/fonts',
  showcase: '#/showcase',
  quiz: '#/quiz',
  licensing: '#/licensing',
  contact: '#/contact',
  partner: '#/partner',
};

function parseHashToPage(hash: string): PageId {
  const clean = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (clean === 'fonts' || clean === 'courses' || clean === 'catalog') return 'fonts';
  if (clean === 'showcase' || clean === 'results' || clean === 'reviews') return 'showcase';
  if (clean === 'quiz') return 'quiz';
  if (clean === 'licensing' || clean === 'method' || clean === 'schedule' || clean === 'faq') {
    return 'licensing';
  }
  if (clean === 'contact' || clean === 'inquire') return 'contact';
  if (clean === 'partner' || clean === 'basalte' || clean === 'sponsored') return 'partner';
  return 'home';
}

function normalizeFontTitle(title: string): string {
  if (TOP_16_FONTS.some((f) => f.title === title)) {
    return title;
  }
  const lower = title.toLowerCase();
  const match = TOP_16_FONTS.find((f) => f.title.toLowerCase().includes(lower));
  return match?.title || TOP_16_FONTS[0]?.title || title;
}

export default function App() {
  const mouse = useRef({x: -999, y: -999});
  const smooth = useRef({x: -999, y: -999});
  const rafRef = useRef<number | null>(null);

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    }
    return 'light';
  });

  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    if (typeof window !== 'undefined') {
      const parsed = parseHashToPage(window.location.hash);
      return parsed === 'partner' ? 'home' : parsed;
    }
    return 'home';
  });

  const [partnerOpen, setPartnerOpen] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return parseHashToPage(window.location.hash) === 'partner';
    }
    return false;
  });

  const [cursorPos, setCursorPos] = useState({x: -999, y: -999});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSpecimenFont, setActiveSpecimenFont] = useState<FontProduct | null>(null);

  const [selectedFont, setSelectedFont] = useState<string>(
    () => TOP_16_FONTS[0]?.title || 'Alphaxen Pirate',
  );
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [brandNameDraft, setBrandNameDraft] = useState('');
  const [isPastHero, setIsPastHero] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  useEffect(() => {
    if (!partnerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [partnerOpen]);

  useEffect(() => {
    const handleHashChange = () => {
      const nextPage = parseHashToPage(window.location.hash);
      setMobileMenuOpen(false);
      if (nextPage === 'partner') {
        setPartnerOpen(true);
        return;
      }
      setPartnerOpen(false);
      setCurrentPage(nextPage);
      window.scrollTo({top: 0, behavior: 'auto'});
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const preload = new Image();
    preload.src = HERO_REVEAL_IMAGE;
  }, []);

  useEffect(() => {
    if (currentPage !== 'home') {
      setIsPastHero(true);
      return;
    }

    const handleScroll = () => {
      const heroEl = document.getElementById('hero');
      if (!heroEl) return;
      const rect = heroEl.getBoundingClientRect();
      setIsPastHero(rect.bottom <= 80);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  useEffect(() => {
    if (currentPage !== 'home') return;

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouse.current.x = e.touches[0].clientX;
        mouse.current.y = e.touches[0].clientY;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, {passive: true});
    window.addEventListener('touchmove', handleTouchMove, {passive: true});

    const tick = () => {
      const dx = mouse.current.x - smooth.current.x;
      const dy = mouse.current.y - smooth.current.y;

      if (Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) {
        smooth.current.x += dx * 0.1;
        smooth.current.y += dy * 0.1;
        setCursorPos({x: smooth.current.x, y: smooth.current.y});
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [currentPage]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const navigateTo = useCallback((page: PageId) => {
    setMobileMenuOpen(false);
    if (page === 'partner') {
      setPartnerOpen(true);
      return;
    }
    setPartnerOpen(false);
    setCurrentPage(page);
    const targetHash = PAGE_HASH_MAP[page];
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({top: 0, behavior: 'auto'});
  }, []);

  const handleClosePartner = useCallback(() => {
    setPartnerOpen(false);
    if (parseHashToPage(window.location.hash) === 'partner') {
      const returnHash = PAGE_HASH_MAP[currentPage] || '#/';
      window.history.replaceState(null, '', returnHash);
    }
  }, [currentPage]);

  const handleSelectFontForInquiry = useCallback(
    (fontTitle: string) => {
      setSelectedFont(normalizeFontTitle(fontTitle));
      setFormSubmitted(false);
      navigateTo('contact');
    },
    [navigateTo],
  );

  const handleBrandInquiry = useCallback(
    (brandName: string) => {
      setBrandNameDraft(brandName.trim());
      setFormSubmitted(false);
      navigateTo('contact');
    },
    [navigateTo],
  );

  const handleCloseSpecimen = useCallback(() => {
    setActiveSpecimenFont(null);
  }, []);

  const isDark = theme === 'dark';
  const useLightNav = !isDark && (currentPage !== 'home' || isPastHero);
  const showInnerBarSurface = currentPage !== 'home' || isPastHero;

  return (
    <div
      className="min-h-screen flex flex-col bg-[#fafaf9] text-[#0a0a0a] dark:bg-black dark:text-[#f5f5f4] tracking-[-0.02em] transition-colors duration-300"
      style={{fontFamily: "'Inter', 'Noto Sans Bengali', sans-serif"}}
    >
      <nav
          className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between gap-3 md:gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6 p-4 sm:p-5 transition-colors ${
            showInnerBarSurface
              ? 'bg-[#fafaf9]/90 dark:bg-black/90 backdrop-blur-md border-b border-black/10 dark:border-white/10'
              : ''
          }`}
        >
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            navigateTo('home');
          }}
          className={`lg:justify-self-start flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 rounded-md transition-colors ${
            useLightNav
              ? 'text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black'
              : 'text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'
          }`}
        >
          <span className="text-lg sm:text-xl font-playfair italic">
            {FOUNDRY_NAME}
          </span>
        </a>

        <div
          className={`hidden md:flex lg:justify-self-center backdrop-blur-md rounded-full px-1.5 lg:px-2 py-1.5 lg:py-2 items-center gap-0.5 lg:gap-1 shrink-0 transition-colors border ${
            useLightNav
              ? 'bg-white/85 border-black/15 shadow-sm'
              : 'bg-white/[0.08] border-white/15'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <a
                key={item.page}
                href={item.hash}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.page);
                }}
                className={`px-3 lg:px-4 py-1.5 rounded-full text-xs lg:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  useLightNav
                    ? isActive
                      ? 'bg-black text-white font-semibold'
                      : 'text-black/75 hover:bg-black/10 hover:text-black'
                    : isActive
                      ? 'bg-white text-gray-900 font-semibold'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <a
          href={FOUNDRY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden md:inline-flex items-center gap-1.5 lg:justify-self-end text-xs lg:text-sm font-semibold px-4 lg:px-5 py-2 lg:py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 ${
            useLightNav
              ? 'bg-black text-white hover:bg-neutral-800'
              : 'bg-white text-gray-900 hover:bg-gray-100'
          }`}
        >
          <span>Shop MyFonts</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          className={`md:hidden flex items-center justify-center w-10 h-10 rounded-full backdrop-blur-md transition-colors shrink-0 cursor-pointer border ${
            useLightNav
              ? 'bg-white/85 border-black/15 text-black hover:bg-black/5'
              : 'bg-white/[0.08] border-white/15 text-white hover:bg-white/15'
          }`}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 z-[110] rounded-2xl bg-black/95 border border-white/15 text-white backdrop-blur-xl p-4 shadow-2xl">
          <div className="flex flex-col gap-1">
            <a
              href="#/"
              aria-current={currentPage === 'home' ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home');
              }}
              className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                currentPage === 'home'
                  ? 'bg-white/15 text-white'
                  : 'text-white/75 hover:bg-white/10 hover:text-white'
              }`}
            >
              Home
            </a>
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.page;
              return (
                <a
                  key={item.page}
                  href={item.hash}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.page);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white/15 text-white'
                      : 'text-white/75 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="mt-3 pt-3 border-t border-white/15 flex flex-col gap-2">
            <a
              href={FOUNDRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-white text-gray-900 hover:bg-gray-100 text-sm font-semibold px-6 py-3 rounded-full transition-colors"
            >
              <span>Shop on MyFonts</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href={buildWhatsAppUrl(
                `Hi ${FOUNDRY_NAME}, I would like to ask about custom font licensing.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 border border-white/20 text-white hover:bg-white/10 text-sm font-medium px-6 py-3 rounded-full transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#60a5fa]" aria-hidden="true" />
              <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
            </a>
          </div>
        </div>
      )}

      <div className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            fonts={TOP_16_FONTS}
            cursorPos={cursorPos}
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigate={navigateTo}
            onSelectFontForInquiry={handleSelectFontForInquiry}
            onBrandInquiry={handleBrandInquiry}
            onOpenSpecimen={setActiveSpecimenFont}
          />
        )}
        {currentPage === 'fonts' && (
          <CoursesPage
            fonts={TOP_16_FONTS}
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigate={navigateTo}
            onSelectFontForInquiry={handleSelectFontForInquiry}
            onOpenSpecimen={setActiveSpecimenFont}
          />
        )}
        {currentPage === 'showcase' && (
          <ResultsPage
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigate={navigateTo}
            onSelectFontForInquiry={handleSelectFontForInquiry}
          />
        )}
        {currentPage === 'quiz' && (
          <QuizPage
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigate={navigateTo}
            onRecommendEnroll={handleSelectFontForInquiry}
          />
        )}
        {currentPage === 'licensing' && (
          <MethodPage
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigate={navigateTo}
            onSelectFontForInquiry={handleSelectFontForInquiry}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage
            fonts={TOP_16_FONTS}
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigate={navigateTo}
            selectedFont={selectedFont}
            onChangeFont={setSelectedFont}
            formSubmitted={formSubmitted}
            onSetFormSubmitted={setFormSubmitted}
            initialClientName={brandNameDraft}
          />
        )}
      </div>

      <footer className="bg-[#fafaf9] border-t border-black/10 text-black/65 dark:bg-black dark:border-white/10 dark:text-white/65 py-10 px-5 sm:px-10 md:px-14 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-sm">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home');
            }}
            className="flex flex-wrap items-center gap-3 hover:text-black dark:hover:text-white transition-colors"
          >
            <span className="font-playfair italic text-lg text-black dark:text-white">
              {FOUNDRY_NAME}
            </span>
            <span aria-hidden="true">·</span>
            <span>by {FOUNDRY_DIRECTOR}</span>
            <span aria-hidden="true">·</span>
            <span>MyFonts Foundry</span>
          </a>
          <div className="flex flex-wrap items-center gap-5">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.page}
                href={item.hash}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(item.page);
                }}
                className={`transition-colors ${
                  currentPage === item.page
                    ? 'text-black dark:text-white font-medium'
                    : 'hover:text-black dark:hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#/partner"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('partner');
              }}
              className="transition-colors whitespace-nowrap hover:text-black dark:hover:text-white"
            >
              Partner
            </a>
            <a
              href={`mailto:${FOUNDRY_EMAIL}`}
              className="hover:text-black dark:hover:text-white transition-colors whitespace-nowrap"
            >
              Email
            </a>
            <a
              href={FOUNDRY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-black dark:hover:text-white transition-colors whitespace-nowrap"
            >
              MyFonts Store
            </a>
          </div>
        </div>
      </footer>

      {partnerOpen && (
        <PartnerPage
          isDark={isDark}
          onToggleTheme={toggleTheme}
          onNavigate={navigateTo}
          onClose={handleClosePartner}
        />
      )}

      <SampleNotesModal
        font={activeSpecimenFont}
        onClose={handleCloseSpecimen}
        onInquire={handleSelectFontForInquiry}
      />
    </div>
  );
}
