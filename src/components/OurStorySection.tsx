import React, { useEffect, useRef, useState } from 'react';
import { Calendar, MapPin, UserCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useShowroom } from '../context/ShowroomContext';
import { EditorialSilkPlate } from './EditorialSilkPlate';

export const OurStorySection: React.FC = () => {
  const { mediaUrls } = useShowroom();
  const gridRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [storyEntered, setStoryEntered] = useState(false);

  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
    if (imgRef.current?.complete && imgRef.current.naturalWidth > 0) {
      setImageLoaded(true);
    }
  }, [mediaUrls.ourStoryImageUrl]);

  // Replayable IntersectionObserver for Split Slide Reveal (visual & text meet in center)
  useEffect(() => {
    const gridEl = gridRef.current;
    if (!gridEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setStoryEntered(entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(gridEl);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="our-story"
      style={{ overflowX: 'hidden' }}
      className="scroll-mt-16 relative bg-white text-[#1A080B] py-20 sm:py-28 lg:py-36 overflow-x-hidden overflow-y-hidden border-t border-[#9E071B]/12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Editorial Media Column — slides in from right (visual leads) */}
          <div
            style={{
              opacity: storyEntered ? 1 : 0,
              transform: storyEntered
                ? 'translate3d(0, 0, 0)'
                : 'translate3d(60px, 0, 0)',
              transition:
                'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.9s ease',
              transitionDelay: '0ms',
            }}
            className="lg:col-span-6 will-change-transform"
          >
            <div className="relative p-3 sm:p-4 border-2 border-[#D97706] bg-[#8B0018] shadow-[0_24px_60px_rgba(139,0,24,0.22)]">
              {!imageError ? (
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#5C0410]">
                  <img
                    ref={imgRef}
                    src={mediaUrls.ourStoryImageUrl}
                    alt="Subam Pattu Center Yellow and Red Silk Sarees"
                    onLoad={() => setImageLoaded(true)}
                    onError={() => setImageError(true)}
                    className={`h-full w-full object-cover transition-all duration-700 hover:scale-[1.03] ${
                      imageLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  {!imageLoaded && (
                    <div className="absolute inset-0">
                      <EditorialSilkPlate
                        title="Subam Pattu Center"
                        subtitle="Showroom Editorial Photograph"
                        label="Our Story"
                        tone="maroon"
                        aspectClassName="h-full w-full"
                      />
                    </div>
                  )}
                </div>
              ) : (
                <EditorialSilkPlate
                  title="Subam Pattu Center"
                  subtitle="Where Tradition Meets Timeless Elegance"
                  label="Our Story"
                  tone="maroon"
                  aspectClassName="aspect-[4/5] w-full"
                />
              )}

              {/* Corner detail plaque */}
              <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#FFD447] font-semibold">
                <span>Siruvanthadu Showroom</span>
                <span className="px-2.5 py-0.5 bg-[#FFD447] text-[#5C0410]">
                  {SITE_CONFIG.sundayShopNote}
                </span>
              </div>
            </div>
          </div>

          {/* Editorial Narrative Column — slides in from left with 100ms delay */}
          <div
            style={{
              opacity: storyEntered ? 1 : 0,
              transform: storyEntered
                ? 'translate3d(0, 0, 0)'
                : 'translate3d(-60px, 0, 0)',
              transition:
                'transform 0.9s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.9s ease',
              transitionDelay: storyEntered ? '100ms' : '0ms',
            }}
            className="lg:col-span-6 space-y-7 will-change-transform"
          >
            <div className="story-fade inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9E071B] font-bold">
              <span className="h-[2px] w-8 bg-[#D97706]" />
              <span>Our Story</span>
            </div>

            <h2 className="story-fade font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-wide text-[#9E071B] leading-[1.08]">
              A Legacy of Elegance
            </h2>

            <p className="story-fade text-base sm:text-lg text-[#5C0410] leading-[1.85] font-normal">
              At Subam Pattu Center, we celebrate the timeless beauty of Indian
              sarees. Every saree represents elegance, tradition, and the cultural
              richness of Indian craftsmanship. Discover beautiful collections for
              weddings, festivals, celebrations, and life&rsquo;s most memorable
              occasions.
            </p>

            {/* Editorial Business Colophon (strictly factual details only) */}
            <div className="story-fade pt-6 border-t-2 border-[#D97706]/40 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-[#FFFDF8] border border-[#D97706]/45 shadow-sm space-y-1">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#9E071B] font-bold flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-[#B45309]" />
                  Proprietor
                </p>
                <p className="font-display text-xl font-bold text-[#5C0410]">
                  {SITE_CONFIG.proprietor}
                </p>
              </div>

              <div className="p-4 bg-[#FFFDF8] border border-[#D97706]/45 shadow-sm space-y-1">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#9E071B] font-bold flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-[#B45309]" />
                  Leader
                </p>
                <p className="font-display text-xl font-bold text-[#5C0410]">
                  {SITE_CONFIG.leader}
                </p>
              </div>

              <div className="p-4 bg-[#FFFDF8] border border-[#D97706]/45 shadow-sm space-y-1">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#9E071B] font-bold flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#B45309]" />
                  Location
                </p>
                <p className="text-sm font-semibold text-[#5C0410]">
                  {SITE_CONFIG.location}
                </p>
              </div>

              <div className="p-4 bg-[#9E071B] text-[#FFD447] border border-[#FFD447] shadow-sm space-y-1">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#FEF08A] font-bold flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#FFD447]" />
                  Showroom Schedule
                </p>
                <p className="text-sm font-bold text-[#FFD447]">
                  {SITE_CONFIG.sundayShopNote}
                </p>
              </div>
            </div>

            <div className="story-fade pt-2">
              <a
                href="#bridal-collection"
                onClick={(e) => {
                  e.preventDefault();
                  document
                    .getElementById('bridal-collection')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#9E071B] text-[#FFD447] hover:bg-[#7A0414] text-xs uppercase tracking-[0.24em] font-bold transition-colors shadow-md"
              >
                <span>Explore the Bridal Rail</span>
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
