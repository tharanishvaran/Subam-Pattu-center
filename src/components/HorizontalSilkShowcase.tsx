import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Eye, MessageSquare } from 'lucide-react';
import { HORIZONTAL_SHOWCASE_CHAPTERS } from '../data/catalog';
import { useShowroom } from '../context/ShowroomContext';
import type { HorizontalShowcaseChapter, SareeProduct } from '../types/saree';
import { EditorialSilkPlate } from './EditorialSilkPlate';

gsap.registerPlugin(ScrollTrigger);

const VARIANT_CLASSES: Record<
  HorizontalShowcaseChapter['layoutVariant'],
  {
    wrapper: string;
    title: string;
    subtitle: string;
    body: string;
    badge: string;
  }
> = {
  bridal: {
    wrapper: 'bg-[#8B0018] border-[#FFD447] text-[#FFF8DC]',
    title: 'text-[#FFD447]',
    subtitle: 'text-[#FFE885]',
    body: 'text-[#FFF3C4]',
    badge: 'border-[#FFD447] text-[#FFD447]',
  },
  traditional: {
    wrapper: 'bg-[#FFF4C4] border-[#FFD447] text-[#5C0410]',
    title: 'text-[#9E071B]',
    subtitle: 'text-[#B80F24]',
    body: 'text-[#5C0410]',
    badge: 'border-[#9E071B] text-[#9E071B]',
  },
  wedding: {
    wrapper: 'bg-[#FFD447] border-[#9E071B] text-[#5C0410]',
    title: 'text-[#8B0018]',
    subtitle: 'text-[#5C0410]',
    body: 'text-[#5C0410]',
    badge: 'border-[#8B0018] text-[#8B0018]',
  },
  festive: {
    wrapper: 'bg-[#A80F24] border-[#FFD447] text-[#FFF8DC]',
    title: 'text-[#FFD447]',
    subtitle: 'text-[#FFF8DC]',
    body: 'text-[#FFF3C4]',
    badge: 'border-[#FFD447] text-[#FFD447]',
  },
};

export const HorizontalSilkShowcase: React.FC = () => {
  const { products, openProductDetail, requestEnquiry, jumpToCategory } =
    useShowroom();
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; scrollLeft: number } | null>(null);

  // Pair each showcase chapter with supplied products in that category (if any)
  const chapterSlides = useMemo(() => {
    return HORIZONTAL_SHOWCASE_CHAPTERS.map((chapter) => {
      const matchingProducts = products.filter(
        (p) => p.category === chapter.category && p.available
      );
      return {
        chapter,
        primaryProduct: matchingProducts[0] ?? null,
        extraProducts: matchingProducts.slice(1, 3),
      };
    });
  }, [products]);

  // Desktop GSAP ScrollTrigger horizontal translation
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !stageRef.current || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const stage = stageRef.current;
      const track = trackRef.current;
      if (!stage || !track) return;

      const getDistance = () =>
        Math.max(0, track.scrollWidth - stage.clientWidth);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: stage,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          end: () => `+=${Math.max(getDistance(), window.innerHeight * 0.8)}`,
          onUpdate: (self) => {
            setProgress(self.progress);
            const idx = Math.min(
              chapterSlides.length - 1,
              Math.floor(self.progress * chapterSlides.length)
            );
            setActiveIndex(idx);
          },
        },
      });

      triggerRef.current = tween.scrollTrigger ?? null;

      // Subtle parallax on slide imagery
      gsap.utils.toArray<HTMLElement>('.h-slide-parallax').forEach((el) => {
        gsap.fromTo(
          el,
          { xPercent: -4 },
          {
            xPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              containerAnimation: tween,
              start: 'left right',
              end: 'right left',
              scrub: true,
            },
          }
        );
      });

      return () => {
        triggerRef.current = null;
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [chapterSlides.length, products.length]);

  // Mobile/Tablet native scroll progress tracking
  const handleNativeScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const maxScroll = container.scrollWidth - container.clientWidth;
    if (maxScroll <= 0) return;
    const pct = container.scrollLeft / maxScroll;
    setProgress(pct);
    setActiveIndex(
      Math.min(
        chapterSlides.length - 1,
        Math.floor(pct * chapterSlides.length)
      )
    );
  };

  // Drag-to-scroll on touch/tablet/overflow container
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const container = scrollContainerRef.current;
    if (!container || window.innerWidth >= 1024) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      scrollLeft: container.scrollLeft,
    };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current || !scrollContainerRef.current)
      return;
    const dx = e.clientX - dragStartRef.current.x;
    scrollContainerRef.current.scrollLeft = dragStartRef.current.scrollLeft - dx;
  };

  const stopDragging = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const jumpToChapter = (index: number) => {
    const ratio =
      chapterSlides.length <= 1 ? 0 : index / (chapterSlides.length - 1);

    if (window.innerWidth >= 1024 && triggerRef.current) {
      const st = triggerRef.current;
      const targetY = st.start + (st.end - st.start) * ratio;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
      return;
    }

    const container = scrollContainerRef.current;
    if (container) {
      const maxScroll = container.scrollWidth - container.clientWidth;
      container.scrollTo({ left: maxScroll * ratio, behavior: 'smooth' });
    }
  };

  const renderSlideMedia = (
    chapter: HorizontalShowcaseChapter,
    product: SareeProduct | null
  ) => {
    if (product) {
      return (
        <div
          className="group relative h-full w-full overflow-hidden bg-[#211A18] cursor-pointer"
          onClick={() => openProductDetail(product)}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-slide-parallax h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#5C0410]/85 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#FFD447] font-semibold">
                {product.category}
              </p>
              <p className="font-display text-xl font-bold text-[#FFF8DC]">
                {product.name}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#5C0410] bg-[#FFD447] px-2.5 py-1 font-bold">
              <Eye className="w-3 h-3" />
              Details
            </span>
          </div>
        </div>
      );
    }

    return (
      <div className="h-slide-parallax h-full w-full">
        <EditorialSilkPlate
          title={chapter.title}
          subtitle={chapter.subtitle}
          label={chapter.motifLabel}
          tone={chapter.accentTone === 'ivory' ? 'maroon' : chapter.accentTone}
          aspectClassName="h-full w-full min-h-[300px] sm:min-h-[360px]"
        />
      </div>
    );
  };

  return (
    <section
      id="horizontal-showcase"
      className="relative bg-gradient-to-b from-[#6E0412] via-[#8B0018] to-[#5C0410] text-[#FFF8DC] border-y-2 border-[#FFD447]"
    >
      <div
        ref={stageRef}
        className="relative lg:h-[100vh] flex flex-col justify-between py-14 sm:py-16 lg:py-12 overflow-hidden"
      >
        {/* Top Promenade Header & Chapter Switcher */}
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-end justify-between gap-5 shrink-0">
          <div>
            <div className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-[#FFD447] font-bold">
              <span className="h-[2px] w-8 bg-[#FFD447]" />
              <span>The Silk Promenade</span>
            </div>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-wide text-[#FFD447]">
              Curated Saree Chapters
            </h2>
          </div>

          {/* Interactive Chapter Index */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {chapterSlides.map(({ chapter }, idx) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => jumpToChapter(idx)}
                className={`text-[10px] sm:text-[11px] uppercase tracking-[0.2em] px-3.5 py-1.5 border font-semibold transition-colors cursor-pointer ${activeIndex === idx
                  ? 'border-[#FFD447] bg-[#FFD447] text-[#5C0410]'
                  : 'border-[#FFD447]/45 text-[#FFF3C4] hover:border-[#FFD447] hover:text-[#FFD447]'
                  }`}
              >
                {chapter.indexLabel} &middot; {chapter.title}
              </button>
            ))}
          </div>
        </div>

        {/* Horizontal Track */}
        <div
          ref={scrollContainerRef}
          onScroll={handleNativeScroll}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={stopDragging}
          onPointerLeave={stopDragging}
          className={`mt-8 lg:mt-6 flex-1 min-h-0 flex items-center overflow-x-auto lg:overflow-hidden snap-x snap-mandatory lg:snap-none luxury-scrollbar ${isDragging ? 'cursor-grabbing' : 'cursor-grab lg:cursor-default'
            }`}
        >
          <div
            ref={trackRef}
            className="flex items-stretch gap-6 sm:gap-8 lg:gap-12 px-5 sm:px-8 lg:px-[6vw] pb-4 lg:pb-0 will-change-transform"
          >
            {chapterSlides.map(({ chapter, primaryProduct, extraProducts }) => {
              const style = VARIANT_CLASSES[chapter.layoutVariant];
              const isReversed =
                chapter.layoutVariant === 'traditional' ||
                chapter.layoutVariant === 'festive';
              const isLightCard =
                chapter.layoutVariant === 'traditional' ||
                chapter.layoutVariant === 'wedding';

              return (
                <article
                  key={chapter.id}
                  className={`snap-center shrink-0 w-[86vw] sm:w-[74vw] md:w-[68vw] lg:w-[74vw] max-w-[1040px] border-2 ${style.wrapper} grid grid-cols-1 md:grid-cols-12 overflow-hidden shadow-[0_24px_60px_rgba(42,10,12,0.45)]`}
                >
                  {/* Visual Column */}
                  <div
                    className={`md:col-span-6 lg:col-span-7 min-h-[280px] sm:min-h-[340px] lg:h-[56vh] overflow-hidden ${isReversed ? 'md:order-2' : 'md:order-1'
                      }`}
                  >
                    {renderSlideMedia(chapter, primaryProduct)}
                  </div>

                  {/* Editorial Narrative Column */}
                  <div
                    className={`md:col-span-6 lg:col-span-5 p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-4 ${isReversed ? 'md:order-1' : 'md:order-2'
                      }`}
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <span
                          className={`text-[10px] uppercase tracking-[0.26em] px-2.5 py-1 border font-bold ${style.badge}`}
                        >
                          {chapter.indexLabel} &mdash; {chapter.motifLabel}
                        </span>
                      </div>

                      <div>
                        <p
                          className={`font-editorial italic text-base sm:text-lg ${style.subtitle}`}
                        >
                          {chapter.subtitle}
                        </p>
                        <h3
                          className={`mt-1 font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-wide ${style.title}`}
                        >
                          {chapter.title}
                        </h3>
                      </div>

                      <p className={`text-sm leading-relaxed ${style.body}`}>
                        {chapter.description}
                      </p>

                      {extraProducts.length > 0 && (
                        <div className="pt-2 grid grid-cols-2 gap-2.5">
                          {extraProducts.map((comp) => (
                            <button
                              key={comp.id}
                              type="button"
                              onClick={() => openProductDetail(comp)}
                              className="group/thumb relative aspect-[4/3] overflow-hidden border border-[#FFD447]/70 text-left cursor-pointer"
                              title={comp.name}
                            >
                              <img
                                src={comp.image}
                                alt={comp.name}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                              />
                              <span className="absolute inset-x-0 bottom-0 px-2 py-1 bg-[#5C0410]/85 text-[9px] text-[#FFD447] truncate font-semibold">
                                {comp.name}
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-current/20 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => jumpToCategory(chapter.category)}
                        className={`inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-bold hover:opacity-80 transition-opacity cursor-pointer ${style.subtitle}`}
                      >
                        <span>View Category</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          requestEnquiry({
                            category: chapter.category,
                            productName: primaryProduct?.name,
                          })
                        }
                        className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] px-4 py-2 font-bold transition-colors cursor-pointer ${isLightCard
                          ? 'bg-[#9E071B] text-[#FFD447] hover:bg-[#7A0414]'
                          : 'bg-[#FFD447] text-[#5C0410] hover:bg-[#FFE885]'
                          }`}
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        Enquire
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Bottom Progress Indicator */}
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 pt-5 shrink-0 flex items-center justify-between gap-6">
          <div className="flex-1 h-[3px] bg-[#FFD447]/25 overflow-hidden">
            <div
              className="h-full bg-[#FFD447] transition-transform duration-150 origin-left"
              style={{
                transform: `scaleX(${Math.max(0.06, progress)})`,
              }}
            />
          </div>
          <span className="text-[10px] uppercase tracking-[0.26em] text-[#FFD447] font-bold shrink-0">
            <span className="hidden lg:inline">Scroll to glide &middot; </span>
            <span className="lg:hidden">Swipe to explore &middot; </span>
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(chapterSlides.length).padStart(2, '0')}
          </span>
        </div>
      </div>
    </section>
  );
};
