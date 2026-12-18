import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import { useShowroom } from '../context/ShowroomContext';
import { TRY_THE_LOOK_MODELS } from '../data/catalog';

gsap.registerPlugin(ScrollTrigger);

const RUNWAY_TICKER_ITEMS = [
  'TRY THE LOOK',
  'SIGNATURE SILK DRAPES',
  'BRIDAL REDS FOR THE DAY THAT MATTERS',
  'PURE ZARI WOVEN INTO EVERY BORDER',
  'KANCHIPURAM, BANARASI & FESTIVE SILKS',
  'OPEN ALL DAYS INCLUDING SUNDAY',
];

const SCROLL_SPEED_PX_PER_SEC = 52;

export const TryTheLookSection: React.FC = () => {
  const { openProductDetail } = useShowroom();

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);

  const rafRef = useRef<number | null>(null);
  const stepRafRef = useRef<number | null>(null);
  const offsetRef = useRef(0);
  const singleSetWidthRef = useRef(0);
  const isPausedRef = useRef(false);
  const isPointerDownRef = useRef(false);
  const dragStartedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);

  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [modelsEntered, setModelsEntered] = useState(false);

  // Display all 11 AI woman-wearing-saree portraits from `ai saree images/`
  const looks = TRY_THE_LOOK_MODELS;

  // Tripled list ensures smooth bidirectional infinite horizontal wrap
  const loopLooks = useMemo(() => {
    if (looks.length === 0) return [];
    return [...looks, ...looks, ...looks];
  }, [looks]);

  const applyTransform = (rawOffset: number) => {
    const track = trackRef.current;
    const setW = singleSetWidthRef.current;
    if (!track || setW <= 0) return;

    let normalized = rawOffset % setW;
    if (normalized < 0) normalized += setW;
    offsetRef.current = normalized;
    track.style.transform = `translate3d(-${normalized.toFixed(2)}px, 0, 0)`;
  };

  // Replayable Intersection Observer attached directly to the runway container
  useEffect(() => {
    const runwayViewport = viewportRef.current;
    if (!runwayViewport) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setModelsEntered(entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(runwayViewport);

    return () => {
      observer.disconnect();
    };
  }, []);

  // Choreographed GSAP top ribbon & header reveal on vertical scroll from Home
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // 1) Top gold/crimson divider sweep tied to vertical scroll into section
      gsap.fromTo(
        '.ttl-top-ribbon',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          transformOrigin: 'center center',
          scrollTrigger: {
            trigger: section,
            start: 'top 95%',
            end: 'top 42%',
            scrub: 0.8,
          },
        }
      );

      // 2) Crisp editorial heading & control reveal on scroll enter
      gsap.from('.ttl-header-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: section,
          start: 'top 84%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [looks.length]);

  // Measure set width + 60fps GPU subpixel horizontal auto-scroll via translate3d
  useEffect(() => {
    const track = trackRef.current;
    if (!track || looks.length === 0) return;

    const measure = () => {
      if (firstSetRef.current) {
        const computedGap = parseFloat(getComputedStyle(track).gap || '28') || 28;
        singleSetWidthRef.current = firstSetRef.current.offsetWidth + computedGap;
      } else if (track.scrollWidth > 0) {
        singleSetWidthRef.current = track.scrollWidth / 3;
      }
    };

    measure();
    window.addEventListener('resize', measure);

    let lastTime = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (singleSetWidthRef.current <= 0) {
        measure();
      }

      if (
        isPlaying &&
        !isPausedRef.current &&
        !isPointerDownRef.current &&
        singleSetWidthRef.current > 0
      ) {
        applyTransform(offsetRef.current + SCROLL_SPEED_PX_PER_SEC * dt);
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('resize', measure);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      if (stepRafRef.current !== null) window.cancelAnimationFrame(stepRafRef.current);
    };
  }, [isPlaying, looks.length]);

  // Global pointer drag handlers so horizontal dragging never drops or stalls when paused
  useEffect(() => {
    const handleWindowPointerMove = (e: PointerEvent) => {
      if (!isPointerDownRef.current) return;
      const dx = e.clientX - dragStartXRef.current;
      if (!dragStartedRef.current && Math.abs(dx) > 6) {
        dragStartedRef.current = true;
      }
      if (dragStartedRef.current) {
        applyTransform(dragStartOffsetRef.current - dx);
      }
    };

    const handleWindowPointerUp = () => {
      if (!isPointerDownRef.current) return;
      isPointerDownRef.current = false;
      window.setTimeout(() => {
        dragStartedRef.current = false;
      }, 80);
    };

    window.addEventListener('pointermove', handleWindowPointerMove);
    window.addEventListener('pointerup', handleWindowPointerUp);
    window.addEventListener('pointercancel', handleWindowPointerUp);

    return () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerUp);
      window.removeEventListener('pointercancel', handleWindowPointerUp);
    };
  }, []);

  // Trackpad two-finger horizontal swipe / Shift+Wheel support (works while playing or paused)
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleWheel = (e: WheelEvent) => {
      const hasHorizontalIntent = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!hasHorizontalIntent) return;

      e.preventDefault();
      const delta = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      applyTransform(offsetRef.current + delta);
    };

    viewport.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      viewport.removeEventListener('wheel', handleWheel);
    };
  }, []);

  const nudge = (direction: 'left' | 'right') => {
    if (stepRafRef.current !== null) {
      window.cancelAnimationFrame(stepRafRef.current);
    }

    const step = window.innerWidth < 640 ? 220 : 300;
    const start = offsetRef.current;
    const target = start + (direction === 'right' ? step : -step);
    const duration = 380;
    const t0 = performance.now();

    const animateStep = (now: number) => {
      const progress = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      applyTransform(start + (target - start) * eased);
      if (progress < 1) {
        stepRafRef.current = window.requestAnimationFrame(animateStep);
      } else {
        stepRafRef.current = null;
      }
    };

    stepRafRef.current = window.requestAnimationFrame(animateStep);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    isPointerDownRef.current = true;
    dragStartedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
  };

  if (looks.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      id="try-the-look"
      style={{ overflowX: 'hidden' }}
      className="scroll-mt-16 relative bg-white text-[#2B0A0F] pt-14 sm:pt-20 overflow-x-hidden overflow-y-hidden border-b-2 border-[#FFD447]"
    >
      {/* Top Scroll-Linked Gold/Crimson Silk Sweep Divider */}
      <div
        className="ttl-top-ribbon pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#9E071B] via-[#FFD447] to-[#9E071B]"
        aria-hidden="true"
      />

      {/* Header Row with Editorial Staggered Entrance */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="ttl-header-reveal inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#9E071B] font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
              <span>Subam Silk Runway</span>
            </div>
            <h2 className="ttl-header-reveal mt-2 font-editorial text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#2B0A0F]">
              Try the <span className="text-[#9E071B]">Look.</span>
            </h2>
            <p className="ttl-header-reveal mt-2 text-sm sm:text-base text-[#5C0410]/80 max-w-xl">
              Curated silk drapes gliding automatically across our white studio
              runway. Tap any look to inspect details, or pause and drag / swipe horizontally.
            </p>
          </div>

          <div className="ttl-header-reveal flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => nudge('left')}
              className="p-2.5 border border-[#9E071B]/35 text-[#9E071B] hover:bg-[#9E071B] hover:text-[#FFD447] transition-colors cursor-pointer"
              aria-label="Move runway left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#9E071B] text-[#FFD447] hover:bg-[#7A0414] text-xs uppercase tracking-[0.2em] font-bold transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Auto Scroll</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => nudge('right')}
              className="p-2.5 border border-[#9E071B]/35 text-[#9E071B] hover:bg-[#9E071B] hover:text-[#FFD447] transition-colors cursor-pointer"
              aria-label="Move runway right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Pure White Auto-Scrolling Runway */}
      <div className="mt-8 w-full pb-10 bg-white">
        <div
          ref={viewportRef}
          className="relative overflow-hidden bg-white select-none cursor-grab active:cursor-grabbing touch-pan-y"
          onMouseEnter={() => {
            isPausedRef.current = true;
          }}
          onMouseLeave={() => {
            isPausedRef.current = false;
          }}
          onPointerDown={onPointerDown}
          onDragStart={(e) => e.preventDefault()}
        >
          {/* Soft white edge fades */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 z-10 bg-gradient-to-r from-white to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-10 bg-gradient-to-l from-white to-transparent"
            aria-hidden="true"
          />

          <div
            ref={trackRef}
            className="flex items-end gap-4 sm:gap-7 py-6 will-change-transform w-max"
          >
            {/* Primary set for accurate wrap width measurement */}
            <div ref={firstSetRef} className="flex items-end gap-4 sm:gap-7 shrink-0">
              {looks.map((item, idx) => (
                <div
                  key={`primary-${item.id}`}
                  style={{
                    opacity: modelsEntered ? 1 : 0,
                    transform: modelsEntered
                      ? 'translate3d(0, 0, 0)'
                      : 'translate3d(-180px, 0, 0)',
                    transition:
                      'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s ease',
                    transitionDelay: modelsEntered ? `${idx * 120}ms` : '0ms',
                  }}
                  className="shrink-0 will-change-transform"
                >
                  <RunwayModelButton
                    item={item}
                    isSelected={idx === selectedIndex}
                    onHover={() => setSelectedIndex(idx)}
                    onOpen={() => {
                      if (dragStartedRef.current) return;
                      setSelectedIndex(idx);
                      openProductDetail(item);
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Continuation copies for seamless left/right wrapping */}
            {loopLooks.slice(looks.length).map((item, idx) => {
              const realIdx = idx % looks.length;
              return (
                <div
                  key={`loop-${item.id}-${idx}`}
                  style={{
                    opacity: modelsEntered ? 1 : 0,
                    transform: modelsEntered
                      ? 'translate3d(0, 0, 0)'
                      : 'translate3d(-180px, 0, 0)',
                    transition:
                      'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s ease',
                    transitionDelay: modelsEntered
                      ? `${Math.min(looks.length + idx, 14) * 120}ms`
                      : '0ms',
                  }}
                  className="shrink-0 will-change-transform"
                >
                  <RunwayModelButton
                    item={item}
                    isSelected={realIdx === selectedIndex}
                    onHover={() => setSelectedIndex(realIdx)}
                    onOpen={() => {
                      if (dragStartedRef.current) return;
                      setSelectedIndex(realIdx);
                      openProductDetail(item);
                    }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Crimson Red & Yellow Ticker Strip */}
      <div className="border-t-2 border-[#FFD447] bg-[#8B0018] text-[#FFD447] py-2.5 overflow-hidden">
        <div className="flex w-max animate-marquee-slow">
          {[...RUNWAY_TICKER_ITEMS, ...RUNWAY_TICKER_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center gap-6 px-6 text-[10px] sm:text-[11px] uppercase tracking-[0.26em] font-bold whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="text-white" aria-hidden="true">
                &#10022;
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

interface RunwayModelButtonProps {
  item: (typeof TRY_THE_LOOK_MODELS)[number];
  isSelected: boolean;
  onHover: () => void;
  onOpen: () => void;
}

const RunwayModelButton: React.FC<RunwayModelButtonProps> = ({
  item,
  isSelected,
  onHover,
  onOpen,
}) => {
  const visualSrc = item.modelImage || item.runwayCutout || item.image;
  const [imgReady, setImgReady] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setImgReady(true), 600);
    return () => window.clearTimeout(id);
  }, [visualSrc]);

  return (
    <button
      type="button"
      onClick={onOpen}
      onMouseEnter={onHover}
      className={`group relative shrink-0 flex flex-col items-center bg-transparent border-0 p-0 cursor-pointer focus:outline-none transition-transform duration-500 ${
        isSelected
          ? 'scale-[1.06] z-10'
          : 'scale-95 opacity-95 hover:opacity-100 hover:scale-100'
      }`}
    >
      {/* Subtle golden runway floor spotlight on hover/select */}
      <span
        className={`pointer-events-none absolute bottom-12 inset-x-4 h-16 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,212,71,0.28),transparent_72%)] transition-opacity duration-500 ${
          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
        aria-hidden="true"
      />
      <div className="relative h-[310px] sm:h-[400px] lg:h-[450px] w-[190px] sm:w-[245px] lg:w-[275px] flex items-end justify-center bg-transparent">
        {/* Soft Silk Shimmer Placeholder Silhouette while image decodes */}
        <span
          className={`pointer-events-none absolute bottom-1 w-[130px] sm:w-[165px] h-[270px] sm:h-[360px] rounded-t-full rounded-b-2xl animate-silk-shimmer transition-opacity duration-500 ${
            imgReady ? 'opacity-0' : 'opacity-100'
          }`}
          aria-hidden="true"
        />
        <img
          ref={(el) => {
            if (el?.complete && el.naturalWidth > 0 && !imgReady) {
              setImgReady(true);
            }
          }}
          src={visualSrc}
          alt={item.name}
          draggable={false}
          onLoad={() => setImgReady(true)}
          onError={() => setImgReady(true)}
          className={`relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_14px_20px_rgba(0,0,0,0.12)] transition-all duration-700 ease-out group-hover:-translate-y-1.5 ${
            imgReady
              ? 'opacity-100 scale-100 blur-0'
              : 'opacity-0 scale-[0.95] blur-[4px]'
          }`}
        />
      </div>
      <div className="mt-2.5 text-center max-w-[210px]">
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E071B] font-bold">
          {item.category.replace(' Silk Sarees', '').replace(' Sarees', '')}
        </p>
        <p className="mt-0.5 font-display text-xs sm:text-sm font-bold text-[#2B0A0F] truncate">
          {item.name}
        </p>
      </div>
    </button>
  );
};
