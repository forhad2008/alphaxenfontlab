import {
  ArrowRight,
  ExternalLink,
  Layers,
  MessageCircle,
  Play,
  Sparkles,
} from 'lucide-react';
import {RevealLayer} from '../components/RevealLayer';
import {ThemeToggleSwitch} from '../components/ThemeToggleSwitch';
import {GlyphLabSection} from '../components/GlyphLabSection';
import {PANORAMIC_WALL_IMAGE} from '../data/niches';
import heroRevealImage from '../assets/hero-reveal.png';
import type {PageId} from '../components/PageHeader';
import {
  buildWhatsAppUrl,
  type FontProduct,
  FOUNDRY_DIRECTOR,
  FOUNDRY_NAME,
  FOUNDRY_URL,
  TOP_16_FONTS,
} from '../data/foundryData';

const BG_IMAGE_1 =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85';

export const HERO_REVEAL_IMAGE = heroRevealImage;

interface HomePageProps {
  fonts: FontProduct[];
  cursorPos: {x: number; y: number};
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (page: PageId) => void;
  onSelectFontForInquiry: (fontTitle: string) => void;
  onBrandInquiry?: (brandName: string) => void;
  onOpenSpecimen: (font: FontProduct) => void;
}

export function HomePage({
  fonts = TOP_16_FONTS,
  cursorPos,
  isDark,
  onToggleTheme,
  onNavigate,
  onSelectFontForInquiry,
  onBrandInquiry,
  onOpenSpecimen,
}: HomePageProps) {
  return (
    <>
      <section
        id="hero"
        className="relative w-full overflow-hidden h-screen bg-black"
        style={{height: '100dvh'}}
      >
        <div
          className="absolute inset-0 bg-center bg-cover bg-no-repeat z-10 hero-zoom"
          style={{backgroundImage: `url("${BG_IMAGE_1}")`}}
          aria-hidden="true"
        />

        <RevealLayer
          image={HERO_REVEAL_IMAGE}
          cursorX={cursorPos.x}
          cursorY={cursorPos.y}
        />

        <div className="relative z-50 h-full w-full flex flex-col items-center justify-center px-5 pt-12 pb-16 sm:block sm:p-0">
          <div className="w-full max-w-md sm:max-w-none flex flex-col items-center text-center py-6 px-3 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.45)_0%,transparent_75%)] sm:bg-none sm:p-0 sm:rounded-none">
            <div className="sm:absolute sm:top-[17%] lg:top-[18%] sm:left-0 sm:right-0 flex flex-col items-center text-center sm:px-8 pointer-events-none mb-5 sm:mb-0">
              <h1 className="text-white leading-[1.06] drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)] sm:drop-shadow-none">
                <span
                  className="block font-hero-display font-bold text-[clamp(2.2rem,5.8vw,4.65rem)] tracking-[-0.03em] hero-anim hero-reveal"
                  style={{animationDelay: '0.25s'}}
                >
                  Alphaxen
                </span>
                <span
                  className="block font-hero-sub font-medium text-[clamp(1.5rem,3.9vw,3.15rem)] tracking-[-0.02em] mt-1 sm:mt-1.5 text-white/85 hero-anim hero-reveal"
                  style={{animationDelay: '0.42s'}}
                >
                  Font Lab
                </span>
              </h1>
            </div>

            <div className="w-full sm:w-auto sm:absolute sm:bottom-14 md:bottom-16 lg:bottom-20 sm:left-10 sm:right-10 md:left-14 md:right-14 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div
                className="hidden sm:block max-w-[260px] md:max-w-[290px] lg:max-w-[320px] text-left hero-anim hero-fade"
                style={{animationDelay: '0.7s'}}
              >
                <p className="text-xs md:text-sm lg:text-[15px] text-white/80 leading-relaxed">
                  Where Typography Becomes Art. Independent display, geometric sans, blackletter, and variable typefaces crafted by {FOUNDRY_DIRECTOR}.
                </p>
              </div>

              <div
                className="w-full max-w-[300px] mx-auto sm:mx-0 sm:max-w-[250px] md:max-w-[280px] lg:max-w-[305px] flex flex-col items-center text-center sm:items-start sm:text-left gap-4 sm:gap-5 hero-anim hero-fade"
                style={{animationDelay: '0.85s'}}
              >
                <p className="text-[13px] sm:text-xs md:text-sm lg:text-[15px] text-white/90 sm:text-white/80 leading-relaxed drop-shadow-[0_1px_10px_rgba(0,0,0,0.85)] sm:drop-shadow-none">
                  Browse our top 16 bestselling releases below—click any font image to purchase directly on MyFonts.
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      document
                        .getElementById('top-fonts')
                        ?.scrollIntoView({behavior: 'smooth', block: 'start'});
                    }}
                    className="bg-white hover:bg-blue-50 text-[#0a0a0a] text-xs sm:text-sm font-semibold px-6 py-2.5 sm:py-3 rounded-full shadow-lg shadow-black/35 sm:shadow-none transition-all hover:scale-[1.03] active:scale-95 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Explore Top 16 Fonts
                  </button>
                  <a
                    href={FOUNDRY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-white/35 bg-black/30 hover:bg-[#1d4ed8] hover:border-[#1d4ed8] backdrop-blur-sm text-white text-xs sm:text-sm font-medium px-4 py-2.5 sm:py-3 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>MyFonts</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="bg-[#fafaf9] text-[#0a0a0a] dark:bg-[#0c0c0e] dark:text-[#f5f5f4] transition-colors duration-300">
        {/* 01. Top 16 Bestselling Fonts */}
        <section
          id="top-fonts"
          className="scroll-mt-20 border-t border-black/10 dark:border-white/10 py-20 sm:py-24 px-5 sm:px-10 md:px-14"
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between gap-4 mb-3">
              <p className="text-sm text-[#1d4ed8] dark:text-[#60a5fa] font-medium tabular-nums">
                01. Top 16 Bestsellers
              </p>
              <ThemeToggleSwitch isDark={isDark} onToggle={onToggleTheme} />
            </div>

            <div className="mb-6 py-2.5 border-y border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-black/75 dark:text-white/75">
              <p>
                <span className="font-medium text-[#1d4ed8] dark:text-[#60a5fa] mr-2">
                  Official Foundry:
                </span>
                85+ typefaces published by {FOUNDRY_NAME} on MyFonts. Click any poster image below to open its official buying page.
              </p>
              <a
                href={FOUNDRY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-black hover:text-[#1d4ed8] dark:text-white dark:hover:text-[#60a5fa] underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <span>Visit Full MyFonts Collection</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-black/10 dark:border-white/10">
              <h2 className="text-3xl sm:text-5xl font-normal tracking-tight text-black dark:text-white max-w-2xl leading-tight">
                Featured{' '}
                <span className="font-playfair italic font-normal text-black/85 dark:text-white/90">
                  Alphaxen
                </span>{' '}
                Typefaces
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('fonts')}
                className="inline-flex items-center gap-2 border border-black/20 hover:border-[#1d4ed8] hover:text-[#1d4ed8] text-black dark:border-white/20 dark:hover:border-[#60a5fa] dark:hover:text-[#60a5fa] dark:text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
              >
                <span>Filter, Search &amp; Compare All 16</span>
                <ArrowRight className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {fonts.map((font) => (
                <article
                  key={font.id}
                  className="bg-white dark:bg-[#121215] border border-black/[0.08] dark:border-white/[0.08] rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:border-black/25 dark:hover:border-white/25 hover:shadow-lg hover:shadow-black/[0.04] dark:hover:shadow-black/30 group"
                >
                  <div>
                    <a
                      href={font.buyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Buy ${font.title} (${font.priceLabel}) on MyFonts`}
                      className="block relative aspect-[2/1] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-900 border-b border-black/[0.06] dark:border-white/[0.06] focus-visible:outline-2 focus-visible:outline-[#1d4ed8]"
                    >
                      <img
                        src={font.image}
                        alt={`${font.title} typeface poster by ${FOUNDRY_NAME}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </a>

                    <div className="p-5">
                      <div className="flex items-center justify-between gap-2 text-[11px] text-black/55 dark:text-white/55 tabular-nums">
                        <span>
                          {font.index} · {font.fontCount}{' '}
                          {font.fontCount === 1 ? 'style' : 'styles'}
                        </span>
                        {font.hotNew && (
                          <span className="font-medium text-[#1d4ed8] dark:text-[#60a5fa]">
                            Hot New
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex items-baseline justify-between gap-2">
                        <a
                          href={font.buyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-base sm:text-[17px] font-medium text-black dark:text-white hover:text-[#1d4ed8] dark:hover:text-[#60a5fa] transition-colors tracking-tight truncate"
                        >
                          {font.title}
                        </a>
                      </div>

                      <p className="mt-1 text-xs text-black/60 dark:text-white/60">
                        {font.categoryLabel}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3 border-t border-black/[0.06] dark:border-white/[0.06]">
                    <a
                      href={font.buyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 bg-[#0a0a0a] hover:bg-[#1d4ed8] text-white dark:bg-white dark:text-[#0a0a0a] dark:hover:bg-[#2563eb] dark:hover:text-white text-xs font-medium px-4 py-2 rounded-full transition-colors whitespace-nowrap tabular-nums"
                    >
                      <span>Buy · {font.priceLabel}</span>
                      <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onOpenSpecimen(font)}
                      aria-label={`View specimen details for ${font.title}`}
                      className="text-xs font-medium text-black/65 hover:text-[#1d4ed8] dark:text-white/65 dark:hover:text-[#60a5fa] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Details
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 02. Interactive 3D Glyph Lab */}
        <GlyphLabSection
          isDark={isDark}
          onBrowseFonts={() => onNavigate('fonts')}
          onBrandInquiry={onBrandInquiry}
        />

        {/* 02. Foundry Snapshot, Quiz & Custom Licensing */}
        <section className="border-t border-black/10 dark:border-white/10 py-20 sm:py-24 px-5 sm:px-10 md:px-14">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-black/10 dark:border-white/10">
              <div>
                <p className="text-sm text-[#1d4ed8] dark:text-[#60a5fa] font-medium tabular-nums">
                  02. Foundry Snapshot &amp; Reviews
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-normal tracking-tight text-black dark:text-white leading-tight">
                  Engineered for modern{' '}
                  <span className="font-playfair italic font-normal text-black/85 dark:text-white/90">
                    brands
                  </span>
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('showcase')}
                className="inline-flex items-center gap-2 border border-black/20 hover:border-[#1d4ed8] hover:text-[#1d4ed8] text-black dark:border-white/20 dark:hover:border-[#60a5fa] dark:hover:text-[#60a5fa] dark:text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer"
              >
                <span>View Designer Showcase</span>
                <ArrowRight className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-black/10 dark:divide-white/10 border-b border-black/10 dark:border-white/10">
              <div className="py-6 sm:pr-6">
                <p className="text-2xl sm:text-3xl font-medium text-black dark:text-white tabular-nums">
                  85+ Typefaces
                </p>
                <p className="mt-1 text-xs sm:text-sm text-black/65 dark:text-white/65">
                  Published families available worldwide through our official MyFonts foundry
                </p>
              </div>
              <div className="py-6 sm:px-6">
                <p className="text-2xl sm:text-3xl font-medium text-black dark:text-white tabular-nums">
                  144 Max Styles
                </p>
                <p className="mt-1 text-xs sm:text-sm text-black/65 dark:text-white/65">
                  From focused SVG display cuts to expansive enterprise superfamilies like Phill Formax
                </p>
              </div>
              <div className="py-6 sm:pl-6">
                <p className="text-2xl sm:text-3xl font-medium text-black dark:text-white tabular-nums">
                  $10 – $2,899
                </p>
                <p className="mt-1 text-xs sm:text-sm text-black/65 dark:text-white/65">
                  Flexible MyFonts Desktop, Webfont, Variable, and full-family commercial licensing
                </p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-7 rounded-2xl border border-black/10 bg-white dark:border-white/10 dark:bg-[#121215] p-7 sm:p-9 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa] tabular-nums">
                    03. Typography &amp; Licensing Quiz
                  </p>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-normal text-black dark:text-white leading-snug">
                    Find your ideal typeface in{' '}
                    <span className="font-playfair italic">5 minutes</span>
                  </h3>
                  <p className="mt-3 text-sm text-black/70 dark:text-white/70 leading-relaxed">
                    Take the timed 15-question assessment covering kerning, variable axes, and font licensing to get instant explanations and a matched release recommendation.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('quiz')}
                    className="inline-flex items-center gap-2 bg-[#1d4ed8] hover:bg-[#1e40af] text-white text-sm font-medium px-6 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    <span>Open Quiz Page</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('licensing')}
                    className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-sm font-medium px-5 py-3 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Layers className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
                    <span>Licensing &amp; FAQ</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-black/10 bg-white dark:border-white/10 dark:bg-[#121215] p-7 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="text-xs font-medium text-[#1d4ed8] dark:text-[#60a5fa] tabular-nums">
                    04. Custom Type &amp; Inquiries
                  </p>
                  <h3 className="text-xl sm:text-2xl font-normal text-black dark:text-white">
                    Work with {FOUNDRY_DIRECTOR}
                  </h3>
                  <div className="space-y-2 text-xs sm:text-sm text-black/75 dark:text-white/75 pt-1">
                    <p className="flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>Custom brand logotypes, glyph extensions, and bespoke wordmarks.</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <ExternalLink className="w-4 h-4 text-[#1d4ed8] dark:text-[#60a5fa] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>Official retail licensing fulfilled securely via MyFonts.</span>
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectFontForInquiry(fonts[1]?.title || 'Supremetica')}
                    className="inline-flex items-center gap-2 bg-[#0a0a0a] text-white hover:bg-[#1d4ed8] dark:bg-white dark:text-[#0a0a0a] dark:hover:bg-[#2563eb] dark:hover:text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Inquiry Form</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `Hi ${FOUNDRY_NAME}, I would like to ask about custom font licensing.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05. Compact Partner Spotlight Banner -> Dedicated Partner Page */}
        <section className="border-t border-black/10 dark:border-white/10 py-16 sm:py-20 px-5 sm:px-10 md:px-14">
          <div className="max-w-6xl mx-auto">
            <div className="rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-[#0b0a0c] text-[#efe9e1] grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-5 relative min-h-[220px] md:min-h-full overflow-hidden">
                <img
                  src={PANORAMIC_WALL_IMAGE}
                  alt="Basalte volcanic niche fragrance collection preview"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
                <div
                  className="hidden md:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#0b0a0c] to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs font-medium text-[#60a5fa] tracking-wide">
                    Partner Spotlight · Sponsored Feature
                  </p>
                  <h2 className="mt-2.5 text-2xl sm:text-3xl font-normal tracking-tight text-white leading-snug">
                    Explore{' '}
                    <span className="font-playfair italic">Basalte</span>{' '}
                    Volcanic Fragrances
                  </h2>
                  <p className="mt-2.5 text-sm text-white/70 leading-relaxed max-w-lg">
                    A separate interactive showcase featuring five signature scents from our partner house Basalte—with close-up scent notes, ambient sound, and mist effects.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('partner')}
                    className="inline-flex items-center gap-2 bg-white hover:bg-blue-50 text-[#0a0a0a] text-xs sm:text-sm font-semibold px-6 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Explore Interactive Showcase</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <span className="text-[11px] text-white/45">
                    Sponsored partner experience
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
