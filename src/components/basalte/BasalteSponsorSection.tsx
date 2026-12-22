import {useCallback, useEffect, useRef, useState} from 'react';
import {
  Heart,
  Maximize2,
  MessageCircle,
  Minimize2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {buildWhatsAppUrl, FOUNDRY_NAME} from '../../data/foundryData';
import {NICHE_VESSELS} from '../../data/niches';
import {soundEngine} from '../../utils/soundEngine';
import {AtmosphereCanvas, type MistBurstEvent} from './AtmosphereCanvas';
import {BasalteMarkIcon} from './CustomIcons';
import {DetailSheet} from './DetailSheet';
import {WorldStage, type WorldStageHandle} from './WorldStage';

interface BasalteSponsorSectionProps {
  standalone?: boolean;
  immersive?: boolean;
  onClose?: () => void;
}

export function BasalteSponsorSection({
  standalone = false,
  immersive = false,
  onClose,
}: BasalteSponsorSectionProps = {}) {
  const worldRef = useRef<WorldStageHandle | null>(null);
  const scopeRef = useRef<HTMLDivElement | null>(null);
  const burstCounterRef = useRef(0);

  const [litIndex, setLitIndex] = useState(-1);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [sheetVisible, setSheetVisible] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [burstEvent, setBurstEvent] = useState<MistBurstEvent | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const activeVessel =
    currentIndex >= 0 ? NICHE_VESSELS[currentIndex] : null;

  const setAccent = useCallback((index: number) => {
    if (index < 0 || index >= NICHE_VESSELS.length) return;
    if (scopeRef.current) {
      scopeRef.current.style.setProperty(
        '--accent',
        NICHE_VESSELS[index].accentHex,
      );
    }
  }, []);

  const triggerMistBurst = useCallback(
    (clientX: number, clientY: number, color: string) => {
      burstCounterRef.current += 1;
      setBurstEvent({
        id: burstCounterRef.current,
        clientX,
        clientY,
        color,
      });
      soundEngine.playMistBurst();
    },
    [],
  );

  const handleHoverChange = useCallback(
    (idx: number) => {
      setLitIndex(idx);
      if (idx >= 0) {
        setAccent(idx);
        soundEngine.playChord(NICHE_VESSELS[idx].chordHz);
      }
    },
    [setAccent],
  );

  const handleEnterNiche = useCallback(
    async (idx: number) => {
      setAccent(idx);
      await worldRef.current?.enterNiche(idx, false);
    },
    [setAccent],
  );

  const handleBackToWall = useCallback(async () => {
    await worldRef.current?.exitDetail();
  }, []);

  const handleStep = useCallback(async (delta: number) => {
    await worldRef.current?.stepDetail(delta);
  }, []);

  const handleToggleFavorite = useCallback((vesselId: number) => {
    setFavorites((prev) =>
      prev.includes(vesselId)
        ? prev.filter((id) => id !== vesselId)
        : [...prev, vesselId],
    );
  }, []);

  const handleToggleSound = () => {
    const next = soundEngine.toggle();
    setSoundEnabled(next);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (currentIndex >= 0) {
          handleBackToWall();
        } else if (isFullscreen) {
          setIsFullscreen(false);
        } else if (immersive && onClose) {
          onClose();
        }
      }
      if (currentIndex >= 0 && e.key === 'ArrowRight') handleStep(1);
      if (currentIndex >= 0 && e.key === 'ArrowLeft') handleStep(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentIndex, isFullscreen, immersive, onClose, handleBackToWall, handleStep]);

  if (immersive) {
    return (
      <div
        ref={scopeRef}
        className="basalte-sponsor-scope fixed inset-0 z-[120] w-screen overflow-hidden select-none bg-[#0b0a0c]"
        style={{height: '100dvh'}}
      >
        {/* Minimal Close Button Only */}
        <div className="pointer-events-none absolute top-4 right-4 sm:top-5 sm:right-6 z-40">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close showcase"
            className="pointer-events-auto inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-white text-[#0a0a0a] hover:bg-blue-50 text-xs font-semibold shadow-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <X className="w-4 h-4" aria-hidden="true" />
            <span>Close</span>
          </button>
        </div>

        <AtmosphereCanvas burstEvent={burstEvent} />

        <WorldStage
          ref={worldRef}
          litIndex={litIndex}
          currentIndex={currentIndex}
          onHoverChange={handleHoverChange}
          onEnterRequest={handleEnterNiche}
          onEnterComplete={(idx) => {
            setCurrentIndex(idx);
            setLitIndex(idx);
            setAccent(idx);
            requestAnimationFrame(() => setSheetVisible(true));
          }}
          onExitStart={() => {
            setSheetVisible(false);
          }}
          onExitComplete={() => {
            setCurrentIndex(-1);
            setLitIndex(-1);
          }}
          onStepChange={(idx) => {
            setCurrentIndex(idx);
            setLitIndex(idx);
            setAccent(idx);
            soundEngine.playChord(NICHE_VESSELS[idx].chordHz);
            requestAnimationFrame(() => setSheetVisible(true));
          }}
        />

        <DetailSheet
          vessel={activeVessel}
          visible={sheetVisible}
          isFavorite={activeVessel ? favorites.includes(activeVessel.id) : false}
          onBack={handleBackToWall}
          onStep={handleStep}
          onMistBurst={triggerMistBurst}
          onToggleFavorite={handleToggleFavorite}
        />
      </div>
    );
  }

  return (
    <section
      id="sponsored-product"
      className={
        standalone
          ? 'scroll-mt-20 pt-8 pb-20 sm:pb-24'
          : 'scroll-mt-20 border-t border-black/10 dark:border-white/10 pt-20 sm:pt-24 pb-20 sm:pb-24'
      }
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-10 md:px-14 pb-8">
        <div
          className={
            standalone
              ? 'flex flex-wrap items-center justify-between gap-4'
              : 'flex flex-col md:flex-row md:items-end justify-between gap-6'
          }
        >
          {standalone ? (
            <p className="text-xs sm:text-sm text-black/65 dark:text-white/65">
              Select any vessel below to zoom in, release mist, or browse all five scents.
            </p>
          ) : (
            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-[#1d4ed8] dark:text-[#60a5fa] tabular-nums">
                <span>05. Sponsored Collection</span>
                <span aria-hidden="true">·</span>
                <span>Partner Showcase</span>
              </div>
              <h2 className="mt-2 text-3xl sm:text-5xl font-normal tracking-tight text-black dark:text-white leading-tight">
                Featured{' '}
                <span className="font-playfair italic font-normal text-black/85 dark:text-white/90">
                  Basalte
                </span>{' '}
                Fragrances
              </h2>
              <p className="mt-3 text-sm text-black/70 dark:text-white/70 max-w-2xl leading-relaxed">
                Five signature volcanic niche scents from our partner house Basalte—click any vessel to inspect scent notes up close and trigger ambient mist effects.
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {favorites.length > 0 && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-black/75 dark:text-white/75 px-3 py-2 tabular-nums">
                <Heart className="w-3.5 h-3.5 text-[#1d4ed8] dark:text-[#60a5fa] fill-current" aria-hidden="true" />
                <span>Saved: {favorites.length}</span>
              </span>
            )}
            <button
              type="button"
              onClick={handleToggleSound}
              aria-pressed={soundEnabled}
              className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs font-medium px-4 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#1d4ed8] dark:text-[#60a5fa]" aria-hidden="true" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{soundEnabled ? 'Sound On' : 'Enable Sound'}</span>
            </button>
            <button
              type="button"
              onClick={() => setIsFullscreen((prev) => !prev)}
              className="inline-flex items-center gap-2 border border-black/20 hover:bg-black/5 text-black dark:border-white/20 dark:hover:bg-white/10 dark:text-white text-xs font-medium px-4 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{isFullscreen ? 'Exit Fullscreen' : 'Fullscreen View'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-bleed Edge-to-Edge Interactive Basalte 5-Niche Stage */}
      <div
        ref={scopeRef}
        className={`basalte-sponsor-scope overflow-hidden select-none border-y border-black/15 dark:border-white/15 ${
          isFullscreen
            ? 'fixed inset-0 z-[140] w-screen h-screen border-y-0'
            : 'relative w-full h-[500px] sm:h-[620px] lg:h-[720px]'
        }`}
      >
        {/* Stage Brand Watermark / Fullscreen Exit placed cleanly away from fixed navbar */}
        <div
          className={`pointer-events-none absolute left-5 right-5 z-40 flex items-center justify-between gap-3 ${
            isFullscreen ? 'top-5' : 'bottom-4'
          }`}
        >
          {currentIndex < 0 ? (
            <div className="pointer-events-auto inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[#efe9e1] text-xs">
              <BasalteMarkIcon className="w-4 h-4 text-[var(--accent)]" />
              <span className="font-medium tracking-wide">BASALTE</span>
              <span className="text-white/40" aria-hidden="true">·</span>
              <span className="text-white/75 hidden sm:inline">
                Volcanic Niche Collection
              </span>
            </div>
          ) : (
            <span />
          )}

          {isFullscreen && (
            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              className="pointer-events-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-black/65 hover:bg-black/85 backdrop-blur-md border border-white/20 text-[#efe9e1] text-xs font-medium transition-colors cursor-pointer"
            >
              <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Close</span>
            </button>
          )}
        </div>

        <AtmosphereCanvas burstEvent={burstEvent} />

        <WorldStage
          ref={worldRef}
          litIndex={litIndex}
          currentIndex={currentIndex}
          onHoverChange={handleHoverChange}
          onEnterRequest={handleEnterNiche}
          onEnterComplete={(idx) => {
            setCurrentIndex(idx);
            setLitIndex(idx);
            setAccent(idx);
            requestAnimationFrame(() => setSheetVisible(true));
          }}
          onExitStart={() => {
            setSheetVisible(false);
          }}
          onExitComplete={() => {
            setCurrentIndex(-1);
            setLitIndex(-1);
          }}
          onStepChange={(idx) => {
            setCurrentIndex(idx);
            setLitIndex(idx);
            setAccent(idx);
            soundEngine.playChord(NICHE_VESSELS[idx].chordHz);
            requestAnimationFrame(() => setSheetVisible(true));
          }}
        />

        <DetailSheet
          vessel={activeVessel}
          visible={sheetVisible}
          isFavorite={activeVessel ? favorites.includes(activeVessel.id) : false}
          onBack={handleBackToWall}
          onStep={handleStep}
          onMistBurst={triggerMistBurst}
          onToggleFavorite={handleToggleFavorite}
        />
      </div>

      {/* 5-Vessel Quick Selector Strip */}
      <div className="max-w-6xl mx-auto px-5 sm:px-10 md:px-14 pt-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {NICHE_VESSELS.map((vessel, idx) => {
            const isSelected = currentIndex === idx || litIndex === idx;
            return (
              <button
                key={vessel.id}
                type="button"
                onClick={() => handleEnterNiche(idx)}
                onMouseEnter={() => {
                  if (currentIndex < 0) handleHoverChange(idx);
                }}
                className={`group rounded-xl border p-3 text-left transition-all cursor-pointer flex items-center gap-3 ${
                  isSelected
                    ? 'border-[#1d4ed8] bg-neutral-100 dark:bg-white/[0.07]'
                    : 'border-black/15 bg-neutral-50 hover:border-black/35 dark:border-white/15 dark:bg-white/[0.03] dark:hover:border-white/35'
                }`}
              >
                <img
                  src={vessel.thumbImage}
                  alt={vessel.name}
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-lg object-cover shrink-0 bg-neutral-900"
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-black dark:text-white truncate">
                    {vessel.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-black/60 dark:text-white/60 truncate">
                    {vessel.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-black/60 dark:text-white/60">
          <p>
            Sponsored partner product · Click any vessel above for interactive close-up notes and mist effects.
          </p>
          <a
            href={buildWhatsAppUrl(
              `Hi ${FOUNDRY_NAME}, I would like to ask about the sponsored Basalte fragrance collection.`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-black hover:text-[#1d4ed8] dark:text-white dark:hover:text-[#60a5fa] underline underline-offset-4 whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Inquire about sponsored collection</span>
          </a>
        </div>
      </div>
    </section>
  );
}
