import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import {
  MOBILE_WALL_IMAGE,
  NICHE_VESSELS,
  PANORAMIC_WALL_IMAGE,
  WALL_DIMENSIONS,
} from '../../data/niches';
import {VesselSilhouetteIcon} from './CustomIcons';

export interface WorldStageHandle {
  enterNiche: (index: number, instant?: boolean) => Promise<void>;
  exitDetail: () => Promise<void>;
  stepDetail: (delta: number) => Promise<void>;
}

interface WorldStageProps {
  litIndex: number;
  currentIndex: number;
  onHoverChange: (index: number) => void;
  onEnterRequest: (index: number) => void;
  onEnterComplete: (index: number) => void;
  onExitStart: () => void;
  onExitComplete: () => void;
  onStepChange: (index: number) => void;
}

interface PlateRect {
  x: number;
  y: number;
  w: number;
  h: number;
  fade: number;
}

const DUR = 1500;
const EASE = 'cubic-bezier(.62,0,.22,1)';
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const WorldStage = forwardRef<WorldStageHandle, WorldStageProps>(
  function WorldStage(
    {
      litIndex,
      currentIndex,
      onHoverChange,
      onEnterRequest,
      onEnterComplete,
      onExitStart,
      onExitComplete,
      onStepChange,
    },
    ref,
  ) {
    const worldRef = useRef<HTMLDivElement | null>(null);
    const wallLayerRef = useRef<HTMLDivElement | null>(null);
    const wallPlateRef = useRef<HTMLDivElement | null>(null);
    const detailLayerRef = useRef<HTMLDivElement | null>(null);
    const detailPlateRef = useRef<HTMLDivElement | null>(null);
    const shadeRef = useRef<HTMLDivElement | null>(null);

    const [detailSrc, setDetailSrc] = useState<string>(
      NICHE_VESSELS[0].detailImage,
    );
    const [wallReady, setWallReady] = useState(false);
    const [isMobile, setIsMobile] = useState<boolean>(false);

    const busyRef = useRef(false);
    const currentRef = useRef(-1);
    const litRef = useRef(-1);
    const touchStartRef = useRef<{x: number; y: number} | null>(null);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const getStageSize = useCallback(() => {
      const el = worldRef.current;
      return {
        vw: el && el.clientWidth > 0 ? el.clientWidth : window.innerWidth,
        vh: el && el.clientHeight > 0 ? el.clientHeight : window.innerHeight,
      };
    }, []);

    const checkMobile = useCallback(() => {
      const {vw, vh} = getStageSize();
      return vh > vw * 1.02 || vw <= 680;
    }, [getStageSize]);

    const fitWall = useCallback(
      (mob: boolean): PlateRect => {
        const {vw, vh} = getStageSize();
        const {iw, ih} = mob ? WALL_DIMENSIONS.mob : WALL_DIMENSIONS.desk;
        let s = Math.max(vw / iw, vh / ih);
        let fade = 0;
        if (mob && iw * s > vw * 1.12) {
          s = (vw * 1.06) / iw;
        }
        const w = iw * s;
        const h = ih * s;
        const x = (vw - w) / 2;
        let y: number;
        if (h < vh) {
          y = vh - h;
          fade = Math.min(12, (y / h) * 100 + 4);
        } else {
          y = mob ? (vh - h) * 0.42 : (vh - h) * 0.5;
        }
        return {x, y, w, h, fade};
      },
      [getStageSize],
    );

    const fitDetail = useCallback(
      (mob: boolean): PlateRect => {
        const {vw, vh} = getStageSize();
        const {iw, ih} = WALL_DIMENSIONS.desk;
        if (mob) {
          const s = Math.max((vh * 0.72) / ih, (vw * 2.15) / iw);
          const w = iw * s;
          const h = ih * s;
          const x = vw * 0.5 - 0.76 * w;
          const y = Math.max(-h * 0.04, (vh * 0.68 - h) * 0.5);
          return {x, y, w, h, fade: 0};
        }
        const s = Math.max(vw / iw, vh / ih);
        const w = iw * s;
        const h = ih * s;
        const y = (vh - h) * 0.5;
        return {x: (vw - w) / 2, y, w, h, fade: 0};
      },
      [getStageSize],
    );

    const place = (el: HTMLElement | null, r: PlateRect) => {
      if (!el) return;
      el.style.left = `${r.x}px`;
      el.style.top = `${r.y}px`;
      el.style.width = `${r.w}px`;
      el.style.height = `${r.h}px`;
    };

    const aimSpotlight = useCallback((index: number, mob: boolean) => {
      const plate = wallPlateRef.current;
      if (!plate || index < 0) return;
      const v = NICHE_VESSELS[index];
      const r = mob ? v.mobileNicheRect : v.nicheRect;
      const cx = r[0] + r[2] / 2;
      const cy = r[1] + r[3] * 0.56;
      const rx = r[2] * (mob ? 0.96 : 0.92);
      const ry = r[3] * (mob ? 0.78 : 0.72);
      plate.style.setProperty('--cx', `${cx * 100}%`);
      plate.style.setProperty('--cy', `${cy * 100}%`);
      plate.style.setProperty('--rx', `${rx * 100}%`);
      plate.style.setProperty('--ry', `${ry * 100}%`);
    }, []);

    const computeMoves = useCallback(
      (index: number, mob: boolean) => {
        const W = fitWall(mob);
        const D = fitDetail(mob);
        const v = NICHE_VESSELS[index];

        if (mob) {
          const nr = v.mobileNicheRect;
          const lx = (nr[0] + nr[2] / 2) * W.w;
          const ly = (nr[1] + nr[3] / 2) * W.h;
          const k = (0.172 * D.w) / (nr[2] * W.w);
          const targetX = D.x + 0.76 * D.w;
          const targetY = D.y + 0.48 * D.h;
          const wtX = targetX - W.x - k * lx;
          const wtY = targetY - W.y - k * ly;
          const dtX = W.x + lx - D.x - (1 / k) * (0.76 * D.w);
          const dtY = W.y + ly - D.y - (1 / k) * (0.48 * D.h);
          return {
            wallEnd: `translate(${wtX}px, ${wtY}px) scale(${k})`,
            detailStart: `translate(${dtX}px, ${dtY}px) scale(${1 / k})`,
          };
        }

        const c = v.detailCrop;
        const k = D.w / (c[2] * W.w);
        const cx = W.x + c[0] * W.w;
        const cy = W.y + c[1] * W.h;
        const wtX = D.x - W.x - k * (cx - W.x);
        const wtY = D.y - W.y - k * (cy - W.y);
        const dtX = cx - D.x;
        const dtY = cy - D.y;
        return {
          wallEnd: `translate(${wtX}px, ${wtY}px) scale(${k})`,
          detailStart: `translate(${dtX}px, ${dtY}px) scale(${1 / k})`,
        };
      },
      [fitDetail, fitWall],
    );

    const cancelAllAnimations = () => {
      [
        wallPlateRef.current,
        detailPlateRef.current,
        detailLayerRef.current,
        shadeRef.current,
      ].forEach((el) => el?.getAnimations().forEach((a) => a.cancel()));
    };

    const syncLayout = useCallback(() => {
      const mob = checkMobile();
      setIsMobile(mob);
      const W = fitWall(mob);
      place(wallPlateRef.current, W);
      if (wallPlateRef.current) {
        wallPlateRef.current.style.setProperty('--fade', `${W.fade}%`);
      }
      if (currentRef.current >= 0) {
        place(detailPlateRef.current, fitDetail(mob));
      }
      if (litRef.current >= 0) {
        aimSpotlight(litRef.current, mob);
      }
    }, [aimSpotlight, checkMobile, fitDetail, fitWall]);

    useEffect(() => {
      syncLayout();
      let raf = 0;
      const scheduleSync = () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(syncLayout);
      };
      const observer = new ResizeObserver(scheduleSync);
      if (worldRef.current) {
        observer.observe(worldRef.current);
      }
      window.addEventListener('resize', scheduleSync);
      return () => {
        cancelAnimationFrame(raf);
        observer.disconnect();
        window.removeEventListener('resize', scheduleSync);
      };
    }, [syncLayout]);

    useEffect(() => {
      litRef.current = litIndex;
      if (litIndex >= 0) {
        aimSpotlight(litIndex, checkMobile());
      }
    }, [litIndex, aimSpotlight, checkMobile]);

    const enterNicheImpl = useCallback(
      async (index: number, instant = false) => {
        if (busyRef.current || currentRef.current === index) return;
        const mob = checkMobile();
        if (litRef.current !== index) {
          onHoverChange(index);
          aimSpotlight(index, mob);
          if (!instant) await wait(mob ? 160 : 240);
        }

        busyRef.current = true;
        const targetVessel = NICHE_VESSELS[index];
        place(detailPlateRef.current, fitDetail(mob));
        setDetailSrc(targetVessel.detailImage);

        const loader = new Image();
        loader.src = targetVessel.detailImage;
        await Promise.race([loader.decode().catch(() => {}), wait(1400)]);

        currentRef.current = index;
        worldRef.current?.parentElement?.classList.add('in-detail');
        const m = computeMoves(index, mob);
        const dur = instant || prefersReducedMotion ? 1 : DUR;

        if (instant || prefersReducedMotion) {
          if (wallLayerRef.current) wallLayerRef.current.style.opacity = '0';
        } else {
          const opts: KeyframeAnimationOptions = {
            duration: dur,
            easing: EASE,
            fill: 'forwards',
          };
          const wallAnim = wallPlateRef.current?.animate(
            [{transform: 'none'}, {transform: m.wallEnd}],
            opts,
          );
          detailPlateRef.current?.animate(
            [{transform: m.detailStart}, {transform: 'none'}],
            opts,
          );
          detailLayerRef.current?.animate(
            [
              {opacity: 0},
              {opacity: 0, offset: 0.1},
              {opacity: 1, offset: 0.62},
              {opacity: 1},
            ],
            {duration: dur, easing: 'ease-in-out', fill: 'forwards'},
          );
          shadeRef.current?.animate(
            [{opacity: 0}, {opacity: 0, offset: 0.45}, {opacity: 1}],
            {duration: dur, easing: 'ease-out', fill: 'forwards'},
          );
          if (wallAnim) {
            await wallAnim.finished;
          }
          if (wallLayerRef.current) wallLayerRef.current.style.opacity = '0';
        }

        if (detailLayerRef.current) detailLayerRef.current.style.opacity = '1';
        if (shadeRef.current) shadeRef.current.style.opacity = '1';

        onEnterComplete(index);
        busyRef.current = false;
      },
      [
        aimSpotlight,
        checkMobile,
        computeMoves,
        fitDetail,
        onEnterComplete,
        onHoverChange,
        prefersReducedMotion,
      ],
    );

    const exitDetailImpl = useCallback(async () => {
      if (busyRef.current || currentRef.current < 0) return;
      busyRef.current = true;
      const mob = checkMobile();
      const idx = currentRef.current;
      onExitStart();
      await wait(prefersReducedMotion ? 0 : 180);

      const m = computeMoves(idx, mob);
      if (wallLayerRef.current) wallLayerRef.current.style.opacity = '1';

      if (!prefersReducedMotion) {
        cancelAllAnimations();
        const dur = DUR * 0.88;
        const opts: KeyframeAnimationOptions = {
          duration: dur,
          easing: EASE,
          fill: 'forwards',
        };
        const wallAnim = wallPlateRef.current?.animate(
          [{transform: m.wallEnd}, {transform: 'none'}],
          opts,
        );
        detailPlateRef.current?.animate(
          [{transform: 'none'}, {transform: m.detailStart}],
          opts,
        );
        detailLayerRef.current?.animate(
          [
            {opacity: 1},
            {opacity: 1, offset: 0.35},
            {opacity: 0, offset: 0.88},
            {opacity: 0},
          ],
          {duration: dur, easing: 'ease-in-out', fill: 'forwards'},
        );
        shadeRef.current?.animate(
          [{opacity: 1}, {opacity: 0, offset: 0.45}, {opacity: 0}],
          {duration: dur, fill: 'forwards'},
        );
        if (wallAnim) {
          await wallAnim.finished;
        }
      }

      cancelAllAnimations();
      if (detailLayerRef.current) detailLayerRef.current.style.opacity = '0';
      if (shadeRef.current) shadeRef.current.style.opacity = '0';

      currentRef.current = -1;
      worldRef.current?.parentElement?.classList.remove('in-detail');
      onExitComplete();
      busyRef.current = false;
    }, [
      checkMobile,
      computeMoves,
      onExitComplete,
      onExitStart,
      prefersReducedMotion,
    ]);

    const stepDetailImpl = useCallback(
      async (delta: number) => {
        if (busyRef.current || currentRef.current < 0) return;
        busyRef.current = true;
        const mob = checkMobile();
        const nextIndex = (currentRef.current + delta + 5) % 5;
        const targetVessel = NICHE_VESSELS[nextIndex];

        onExitStart();
        const outAnim = detailLayerRef.current?.animate(
          [{opacity: 1}, {opacity: 0}],
          {
            duration: prefersReducedMotion ? 1 : 340,
            easing: 'ease-in',
            fill: 'forwards',
          },
        );
        if (outAnim) await outAnim.finished;

        const loader = new Image();
        loader.src = targetVessel.detailImage;
        await Promise.race([loader.decode().catch(() => {}), wait(1400)]);

        setDetailSrc(targetVessel.detailImage);
        currentRef.current = nextIndex;
        aimSpotlight(nextIndex, mob);
        onStepChange(nextIndex);

        detailLayerRef.current?.getAnimations().forEach((a) => a.cancel());
        if (detailLayerRef.current) {
          detailLayerRef.current.style.opacity = '1';
          detailLayerRef.current.animate([{opacity: 0}, {opacity: 1}], {
            duration: prefersReducedMotion ? 1 : 540,
            easing: 'ease-out',
          });
        }
        busyRef.current = false;
      },
      [aimSpotlight, checkMobile, onExitStart, onStepChange, prefersReducedMotion],
    );

    useImperativeHandle(
      ref,
      () => ({
        enterNiche: enterNicheImpl,
        exitDetail: exitDetailImpl,
        stepDetail: stepDetailImpl,
      }),
      [enterNicheImpl, exitDetailImpl, stepDetailImpl],
    );

    const wallSrc = isMobile ? MOBILE_WALL_IMAGE : PANORAMIC_WALL_IMAGE;

    return (
      <div
        ref={worldRef}
        className={`basalte-world ${litIndex >= 0 ? 'lit' : ''}`}
        aria-label="Basalte sponsored fragrance niches"
        onTouchStart={(e) => {
          if (currentRef.current < 0 || e.touches.length !== 1) return;
          touchStartRef.current = {
            x: e.touches[0].clientX,
            y: e.touches[0].clientY,
          };
        }}
        onTouchEnd={(e) => {
          if (
            currentRef.current < 0 ||
            !touchStartRef.current ||
            e.changedTouches.length !== 1
          ) {
            return;
          }
          const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
          const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
          touchStartRef.current = null;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            stepDetailImpl(dx < 0 ? 1 : -1);
          } else if (dy > 72 && Math.abs(dy) > Math.abs(dx) * 1.4) {
            exitDetailImpl();
          }
        }}
      >
        {/* Panoramic 5-Niche Basalt Wall Layer */}
        <div ref={wallLayerRef} className="basalte-layer">
          <div
            ref={wallPlateRef}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse' && currentIndex < 0) {
                onHoverChange(-1);
              }
            }}
            className="basalte-plate"
          >
            <img
              src={wallSrc}
              alt="Basalte 5-niche volcanic perfume showcase"
              referrerPolicy="no-referrer"
              onLoad={() => setWallReady(true)}
              className={`basalte-wall-img transition-opacity duration-1000 ${
                wallReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
            <div className="basalte-dim" aria-hidden="true" />
            <img
              src={wallSrc}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              className="basalte-glow-img"
            />

            <div
              className="absolute inset-0"
              role="group"
              aria-label="Select a Basalte vessel"
            >
              {NICHE_VESSELS.map((vessel, idx) => {
                const isLit = litIndex === idx;
                const rect = isMobile
                  ? vessel.mobileNicheRect
                  : vessel.nicheRect;
                return (
                  <button
                    key={vessel.id}
                    type="button"
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse' && currentIndex < 0) {
                        onHoverChange(idx);
                      }
                    }}
                    onFocus={() => {
                      if (currentIndex < 0) onHoverChange(idx);
                    }}
                    onClick={() => {
                      if (!busyRef.current && currentRef.current < 0) {
                        onEnterRequest(idx);
                      }
                    }}
                    aria-label={vessel.name}
                    style={{
                      left: `${rect[0] * 100}%`,
                      top: `${rect[1] * 100}%`,
                      width: `${rect[2] * 100}%`,
                      height: `${rect[3] * 100}%`,
                    }}
                    className={`basalte-zone absolute block cursor-pointer touch-manipulation focus-visible:outline focus-visible:outline-1 focus-visible:outline-stone-200/60 focus-visible:outline-offset-4 ${
                      isLit ? 'on' : ''
                    }`}
                  >
                    <span className="basalte-zone-badge pointer-events-none hidden sm:flex absolute left-1/2 top-full flex-col items-center gap-2">
                      <span
                        className="flex items-center justify-center w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/15 shadow-lg"
                        style={{color: vessel.accentHex}}
                      >
                        <VesselSilhouetteIcon
                          shape={vessel.shape}
                          active={isLit}
                          className="w-4 h-5"
                        />
                      </span>
                      <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{
                          backgroundColor: vessel.accentHex,
                          boxShadow: `0 0 10px ${vessel.accentHex}`,
                        }}
                      />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Close-Up Detail Layer */}
        <div
          ref={detailLayerRef}
          className="basalte-layer pointer-events-none opacity-0"
          aria-hidden={currentIndex < 0}
        >
          <div ref={detailPlateRef} className="basalte-plate">
            <img
              src={detailSrc}
              alt=""
              referrerPolicy="no-referrer"
              className="basalte-detail-img object-cover"
            />
          </div>
        </div>

        {/* Chiaroscuro Scrim in Detail Mode */}
        <div ref={shadeRef} className="basalte-shade" aria-hidden="true" />
      </div>
    );
  },
);
