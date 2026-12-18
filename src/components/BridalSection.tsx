import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  MessageCircle,
  Pause,
  Play,
  Sparkles,
} from 'lucide-react';
import { BRIDAL_RAIL_ITEMS, BridalRailItem } from '../data/catalog';
import { useShowroom } from '../context/ShowroomContext';

gsap.registerPlugin(ScrollTrigger);

const RAIL_TICKER_ITEMS = [
  'EVERY SILK ON THE RAIL',
  'BRIDAL REDS & MUHURTHAM YELLOWS',
  'PURE ZARI WOVEN INTO EVERY BORDER',
  'KANCHIPURAM, BANARASI & FESTIVE SILKS',
  'SUBAM PATTU CENTER • SIRUVANTHADU',
];

/** Tripled list allows seamless infinite horizontal wrap in both directions */
const LOOP_RAIL_ITEMS: BridalRailItem[] = [
  ...BRIDAL_RAIL_ITEMS,
  ...BRIDAL_RAIL_ITEMS,
  ...BRIDAL_RAIL_ITEMS,
];

const SCROLL_PX_PER_SEC = 42;

export const BridalSection: React.FC = () => {
  const { openProductDetail, requestEnquiry } = useShowroom();

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const offsetRef = useRef(0);
  const singleSetWidthRef = useRef(0);
  const stepWidthRef = useRef(264);
  const activeIdxRef = useRef(0);

  const isPlayingRef = useRef(true);
  const isPointerDownRef = useRef(false);
  const dragStartedRef = useRef(false);
  const lastDragEndTimeRef = useRef(0);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const stepAnimRafRef = useRef<number | null>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardsEntered, setCardsEntered] = useState(false);

  const items = BRIDAL_RAIL_ITEMS;
  const total = items.length;
  const activeItem = items[activeIndex] ?? items[0];

  const measureRail = useCallback(() => {
    const track = trackRef.current;
    const firstSet = firstSetRef.current;
    if (!track || !firstSet || total === 0) return;

    const computedGap = parseFloat(getComputedStyle(track).gap || '16') || 16;
    const setW = firstSet.offsetWidth + computedGap;
    if (setW > 0) {
      singleSetWidthRef.current = setW;
      stepWidthRef.current = setW / total;
    }
  }, [total]);

  const updateCenterSpotlight = useCallback(
    (normalizedOffset: number) => {
      const viewport = viewportRef.current;
      if (!viewport || total === 0) return;

      const viewportRect = viewport.getBoundingClientRect();
      const centerX = viewportRect.left + viewportRect.width / 2;

      let closestDomIdx = 0;
      let closestDist = Infinity;

      for (let i = 0; i < cardRefs.current.length; i += 1) {
        const card = cardRefs.current[i];
        if (!card) continue;

        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width / 2;
        const dist = Math.abs(cardCenter - centerX);

        if (dist < closestDist) {
          closestDist = dist;
          closestDomIdx = i;
        }

        // Dynamic scale, opacity, and subtle photographic depth blur along rail
        const normDist = Math.min(dist / Math.max(stepWidthRef.current, 180), 2.8);
        const scale = Math.max(0.76, 1.04 - normDist * 0.11);
        const opacity = Math.max(0.55, 1 - normDist * 0.16);
        const blur = normDist < 0.35 ? 0 : Math.min(2.6, (normDist - 0.35) * 1.15);

        card.style.transform = `scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none';
        card.style.zIndex = String(Math.round(30 - normDist * 6));
      }

      const logicalIdx = closestDomIdx % total;
      if (logicalIdx !== activeIdxRef.current) {
        activeIdxRef.current = logicalIdx;
        setActiveIndex(logicalIdx);
      }

      // Keep offset normalized inside middle repetition for seamless left/right room
      offsetRef.current = normalizedOffset;
    },
    [total]
  );

  const applyTransform = useCallback(
    (rawOffset: number) => {
      const track = trackRef.current;
      const setW = singleSetWidthRef.current;
      if (!track || setW <= 0) return;

      let normalized = rawOffset % setW;
      if (normalized < 0) normalized += setW;

      // Render starting in the middle copy (setW + normalized) so left & right sides are always full
      const visualOffset = setW + normalized;
      track.style.transform = `translate3d(-${visualOffset.toFixed(2)}px, 0, 0)`;
      updateCenterSpotlight(normalized);
    },
    [updateCenterSpotlight]
  );

  const centerOffsetForLogicalIndex = useCallback(
    (logicalIdx: number) => {
      const viewport = viewportRef.current;
      const setW = singleSetWidthRef.current;
      const stepW = stepWidthRef.current;
      if (!viewport || setW <= 0 || stepW <= 0) return 0;

      // Middle copy card center without offset is setW + logicalIdx * stepW + stepW / 2
      const trackCenterOffset = logicalIdx * stepW + stepW / 2;
      const halfViewport = viewport.clientWidth / 2;
      let target = trackCenterOffset - halfViewport;
      target = ((target % setW) + setW) % setW;
      return target;
    },
    []
  );

  const animateToOffset = useCallback(
    (targetNormalized: number, duration = 440) => {
      if (stepAnimRafRef.current !== null) {
        window.cancelAnimationFrame(stepAnimRafRef.current);
      }

      const setW = singleSetWidthRef.current;
      if (setW <= 0) return;

      const start = offsetRef.current;
      let delta = targetNormalized - start;
      if (delta > setW / 2) delta -= setW;
      if (delta < -setW / 2) delta += setW;

      const t0 = performance.now();
      const stepTick = (now: number) => {
        const progress = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        applyTransform(start + delta * eased);

        if (progress < 1) {
          stepAnimRafRef.current = window.requestAnimationFrame(stepTick);
        } else {
          stepAnimRafRef.current = null;
        }
      };

      stepAnimRafRef.current = window.requestAnimationFrame(stepTick);
    },
    [applyTransform]
  );

  const stepCarousel = useCallback(
    (direction: -1 | 1) => {
      measureRail();
      const stepW = stepWidthRef.current;
      if (singleSetWidthRef.current <= 0) return;

      if (stepAnimRafRef.current !== null) {
        window.cancelAnimationFrame(stepAnimRafRef.current);
      }

      const start = offsetRef.current;
      const target = start + direction * stepW;
      const t0 = performance.now();
      const duration = 400;

      const stepTick = (now: number) => {
        const progress = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        applyTransform(start + (target - start) * eased);

        if (progress < 1) {
          stepAnimRafRef.current = window.requestAnimationFrame(stepTick);
        } else {
          stepAnimRafRef.current = null;
        }
      };

      stepAnimRafRef.current = window.requestAnimationFrame(stepTick);
    },
    [applyTransform, measureRail]
  );

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Replayable IntersectionObserver for gentle Scale & Fade Reveal on Bridal Rail
  useEffect(() => {
    const railViewport = viewportRef.current;
    if (!railViewport) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setCardsEntered(entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(railViewport);

    return () => observer.disconnect();
  }, []);

  // Choreographed GSAP top ribbon & rail rod draw-in (cards animate cleanly via CSS wrapper)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.bridal-top-ribbon',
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

      gsap.from('.bridal-header-reveal', {
        y: 26,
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

      gsap.from('.bridal-rod-reveal', {
        scaleX: 0,
        duration: 0.9,
        ease: 'power2.out',
        transformOrigin: 'center center',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.bridal-info-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [total]);

  // Measure layout + initialize centered position + run 60fps continuous scroll loop
  useEffect(() => {
    if (total === 0) return;

    measureRail();
    applyTransform(centerOffsetForLogicalIndex(0));

    const initRafId = window.requestAnimationFrame(() => {
      measureRail();
      applyTransform(centerOffsetForLogicalIndex(0));
    });

    const handleResize = () => {
      measureRail();
      applyTransform(offsetRef.current);
    };
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      if (singleSetWidthRef.current <= 0) {
        measureRail();
      }

      if (
        isPlayingRef.current &&
        !isPointerDownRef.current &&
        stepAnimRafRef.current === null &&
        singleSetWidthRef.current > 0
      ) {
        applyTransform(offsetRef.current + SCROLL_PX_PER_SEC * dt);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(initRafId);
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(rafId);
      if (stepAnimRafRef.current !== null) {
        window.cancelAnimationFrame(stepAnimRafRef.current);
      }
    };
  }, [applyTransform, centerOffsetForLogicalIndex, measureRail, total]);

  // Global 1:1 mouse & touch horizontal drag (works seamlessly whether playing or paused)
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!isPointerDownRef.current) return;
      const dx = e.clientX - dragStartXRef.current;
      if (!dragStartedRef.current && Math.abs(dx) > 5) {
        dragStartedRef.current = true;
      }
      if (dragStartedRef.current) {
        applyTransform(dragStartOffsetRef.current - dx);
      }
    };

    const handlePointerUp = () => {
      if (!isPointerDownRef.current) return;
      isPointerDownRef.current = false;
      if (dragStartedRef.current) {
        lastDragEndTimeRef.current = performance.now();
      }
      dragStartedRef.current = false;
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [applyTransform]);

  // Trackpad two-finger horizontal swipe / Shift+Wheel horizontal scroll
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const handleWheel = (e: WheelEvent) => {
      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
      if (!isHorizontal) return;
      e.preventDefault();

      if (stepAnimRafRef.current !== null) {
        window.cancelAnimationFrame(stepAnimRafRef.current);
        stepAnimRafRef.current = null;
      }

      const delta = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      applyTransform(offsetRef.current + delta);
    };

    viewport.addEventListener('wheel', handleWheel, { passive: false });
    return () => viewport.removeEventListener('wheel', handleWheel);
  }, [applyTransform]);

  if (total === 0) return null;

  const handleHangerClick = (item: BridalRailItem, logicalIdx: number) => {
    // Prevent accidental click right after dragging horizontally
    if (performance.now() - lastDragEndTimeRef.current < 240) return;

    if (logicalIdx === activeIndex) {
      openProductDetail(item);
    } else {
      animateToOffset(centerOffsetForLogicalIndex(logicalIdx));
    }
  };

  return (
    <section
      id="bridal-collection"
      ref={sectionRef}
      style={{ overflowX: 'hidden' }}
      className="scroll-mt-16 relative bg-white text-[#1A080B] pt-16 sm:pt-22 overflow-x-hidden overflow-y-hidden border-t border-[#9E071B]/12"
    >
      {/* Top Scroll-Linked Gold & Crimson Hairline Sweep */}
      <div
        className="bridal-top-ribbon pointer-events-none absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#9E071B] via-[#FFD447] to-[#9E071B]"
        aria-hidden="true"
      />

      {/* Centered Heading */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 text-center">
        <div className="bridal-header-reveal inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#9E071B] font-bold">
          <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
          <span>Bridal Saree Showcase</span>
        </div>

        <h2 className="bridal-header-reveal mt-2 font-sans text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight leading-[1.06] text-[#1A080B]">
          Every bridal silk,{' '}
          <span className="bg-gradient-to-r from-[#B90E1C] via-[#D97706] to-[#E8A10C] bg-clip-text text-transparent">
            on the rail.
          </span>
        </h2>

        <p className="bridal-header-reveal mt-2.5 text-sm sm:text-base text-[#5C0410]/80 max-w-xl mx-auto">
          Browse our bridal and wedding silks gliding along the studio rail. Drag,
          swipe horizontally, or tap any saree to bring it to center focus.
        </p>
      </div>

      {/* Continuous Horizontal Chrome Garment Rail */}
      <div className="relative mt-10 sm:mt-12 w-full">
        <div
          ref={viewportRef}
          onPointerDown={(e) => {
            if (e.button !== 0 && e.pointerType === 'mouse') return;
            if (stepAnimRafRef.current !== null) {
              window.cancelAnimationFrame(stepAnimRafRef.current);
              stepAnimRafRef.current = null;
            }
            measureRail();
            isPointerDownRef.current = true;
            dragStartedRef.current = false;
            dragStartXRef.current = e.clientX;
            dragStartOffsetRef.current = offsetRef.current;
          }}
          onDragStart={(e) => e.preventDefault()}
          style={{ touchAction: 'pan-y' }}
          className="relative w-full h-[350px] sm:h-[420px] lg:h-[455px] overflow-hidden cursor-grab active:cursor-grabbing select-none"
          aria-label="Bridal Silk Garment Rail"
        >
          {/* Edge-to-edge steel rail bar drawing in horizontally */}
          <div
            className="bridal-rod-reveal pointer-events-none absolute inset-x-0 top-[23px] sm:top-[27px] lg:top-[29px] h-[3px] sm:h-[4px] bg-gradient-to-b from-[#ECEFF3] via-[#9BA1AB] to-[#6B7280] shadow-[0_2px_6px_rgba(0,0,0,0.16)] z-0"
            aria-hidden="true"
          />

          {/* Soft side white fades */}
          <div
            className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-white to-transparent z-40"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-white to-transparent z-40"
            aria-hidden="true"
          />

          {/* Horizontal Sliding Hanger Track */}
          <div
            ref={trackRef}
            className="flex items-start gap-3 sm:gap-5 pt-[5px] will-change-transform w-max"
          >
            {/* Primary set for exact wrap measurement */}
            <div ref={firstSetRef} className="flex items-start gap-3 sm:gap-5 shrink-0">
              {items.map((item, idx) => (
                <button
                  key={`rail-s1-${item.id}`}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => handleHangerClick(item, idx)}
                  style={{ transformOrigin: '50% 24px', touchAction: 'pan-y' }}
                  aria-label={`${item.name} — view bridal saree`}
                  className="group shrink-0 w-[195px] sm:w-[235px] lg:w-[265px] h-[335px] sm:h-[400px] lg:h-[435px] bg-transparent border-0 p-0 cursor-pointer focus:outline-none will-change-transform"
                >
                  <div
                    style={{
                      opacity: cardsEntered ? 1 : 0,
                      transform: cardsEntered ? 'scale(1)' : 'scale(0.92)',
                      transition:
                        'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.85s ease',
                      transitionDelay: cardsEntered ? `${idx * 100}ms` : '0ms',
                    }}
                    className="w-full h-full will-change-transform"
                  >
                    <RailHangerImage src={item.railImage} alt={item.name} />
                  </div>
                </button>
              ))}
            </div>

            {/* Duplicate sets for seamless left/right infinite wrap */}
            {LOOP_RAIL_ITEMS.slice(total).map((item, loopIdx) => {
              const logicalIdx = loopIdx % total;
              const domIdx = total + loopIdx;
              return (
                <button
                  key={`rail-loop-${domIdx}-${item.id}`}
                  ref={(el) => {
                    cardRefs.current[domIdx] = el;
                  }}
                  type="button"
                  onClick={() => handleHangerClick(item, logicalIdx)}
                  style={{ transformOrigin: '50% 24px', touchAction: 'pan-y' }}
                  aria-label={`${item.name} — view bridal saree`}
                  className="group shrink-0 w-[195px] sm:w-[235px] lg:w-[265px] h-[335px] sm:h-[400px] lg:h-[435px] bg-transparent border-0 p-0 cursor-pointer focus:outline-none will-change-transform"
                >
                  <div
                    style={{
                      opacity: cardsEntered ? 1 : 0,
                      transform: cardsEntered ? 'scale(1)' : 'scale(0.92)',
                      transition:
                        'transform 0.85s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.85s ease',
                      transitionDelay: cardsEntered
                        ? `${Math.min(total + loopIdx, 14) * 100}ms`
                        : '0ms',
                    }}
                    className="w-full h-full will-change-transform"
                  >
                    <RailHangerImage src={item.railImage} alt={item.name} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Active Saree Info & Action CTA */}
        <div className="bridal-info-reveal max-w-2xl mx-auto px-5 pt-2 pb-8 text-center">
          <p className="text-[10.5px] uppercase tracking-[0.22em] font-bold text-[#D97706]">
            {activeItem.weaveTag} &bull; {activeItem.category}
          </p>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#5C0410]">
            {activeItem.name}
          </h3>
          {activeItem.occasion && (
            <p className="mt-1 text-xs sm:text-sm text-[#6E494D]">
              Occasion: {activeItem.occasion}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() =>
                requestEnquiry({
                  category: activeItem.category,
                  productName: activeItem.name,
                })
              }
              className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[#9E071B] hover:bg-[#7A0414] text-[#FFD447] text-xs font-bold uppercase tracking-[0.16em] shadow-md transition-colors cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              Enquire Saree
            </button>

            <button
              type="button"
              onClick={() => openProductDetail(activeItem)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#9E071B]/35 bg-white hover:bg-[#FFF4C4] text-[#5C0410] text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              View Details
            </button>
          </div>

          {/* Rail Navigation Controls */}
          <div className="mt-6 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => stepCarousel(-1)}
              className="w-9 h-9 rounded-full border border-[#9E071B]/25 bg-white text-[#5C0410] hover:bg-[#FFF4C4] hover:border-[#9E071B] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Scroll bridal rail left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1.5 px-2">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    animateToOffset(centerOffsetForLogicalIndex(idx))
                  }
                  aria-label={`Select ${item.name}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'w-7 bg-[#9E071B]'
                      : 'w-2 bg-[#D97706]/35 hover:bg-[#9E071B]/60'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => stepCarousel(1)}
              className="w-9 h-9 rounded-full border border-[#9E071B]/25 bg-white text-[#5C0410] hover:bg-[#FFF4C4] hover:border-[#9E071B] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Scroll bridal rail right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="ml-1 px-3 h-9 rounded-full border border-[#9E071B]/25 bg-[#FFF4C4]/80 hover:bg-[#FFD447] text-[#5C0410] text-[11px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              aria-label={isPlaying ? 'Pause rail slide' : 'Resume rail slide'}
            >
              {isPlaying ? (
                <Pause className="w-3 h-3" />
              ) : (
                <Play className="w-3 h-3" />
              )}
              <span className="hidden sm:inline">
                {isPlaying ? 'Sliding' : 'Paused'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Crimson Red & Yellow Ticker Ribbon */}
      <div className="border-t-2 border-[#FFD447] bg-[#8B0018] text-[#FFD447] py-2.5 overflow-hidden">
        <div className="flex w-max animate-marquee-slow">
          {[...RAIL_TICKER_ITEMS, ...RAIL_TICKER_ITEMS].map((item, i) => (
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

interface RailHangerImageProps {
  src: string;
  alt: string;
}

const RailHangerImage: React.FC<RailHangerImageProps> = ({ src, alt }) => {
  const [imgReady, setImgReady] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setImgReady(true), 600);
    return () => window.clearTimeout(id);
  }, [src]);

  return (
    <div className="relative w-full h-full flex items-start justify-center">
      {/* Shimmer silhouette matching hanging saree panel while image decodes */}
      <span
        className={`pointer-events-none absolute top-[72px] sm:top-[84px] lg:top-[90px] w-[108px] sm:w-[132px] lg:w-[148px] h-[230px] sm:h-[275px] lg:h-[305px] rounded-md animate-silk-shimmer transition-opacity duration-500 ${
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
        src={src}
        alt={alt}
        draggable={false}
        onLoad={() => setImgReady(true)}
        onError={() => setImgReady(true)}
        className={`relative z-10 w-full h-full object-contain object-top drop-shadow-[0_14px_22px_rgba(92,4,16,0.18)] transition-all duration-700 ease-out group-hover:scale-[1.03] ${
          imgReady
            ? 'opacity-100 scale-100 blur-0'
            : 'opacity-0 scale-[0.95] blur-[4px]'
        }`}
      />
    </div>
  );
};

