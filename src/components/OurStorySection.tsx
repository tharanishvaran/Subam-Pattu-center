import React, { useEffect, useRef, useState } from 'react';
import { Calendar, MapPin, Store, UserCheck, Users } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { EditorialSilkPlate } from './EditorialSilkPlate';

export const OurStorySection: React.FC = () => {
  const gridRef = useRef<HTMLDivElement>(null);
  const frontImgRef = useRef<HTMLImageElement>(null);
  const ownersImgRef = useRef<HTMLImageElement>(null);

  const [frontLoaded, setFrontLoaded] = useState(false);
  const [frontError, setFrontError] = useState(false);
  const [ownersLoaded, setOwnersLoaded] = useState(false);
  const [ownersError, setOwnersError] = useState(false);
  const [storyEntered, setStoryEntered] = useState(false);

  useEffect(() => {
    if (frontImgRef.current?.complete && frontImgRef.current.naturalWidth > 0) {
      setFrontLoaded(true);
    }
    if (ownersImgRef.current?.complete && ownersImgRef.current.naturalWidth > 0) {
      setOwnersLoaded(true);
    }
  }, []);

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
      { threshold: 0.12 }
    );
    observer.observe(gridEl);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="our-story"
      style={{ overflowX: 'hidden' }}
      className="scroll-mt-16 relative bg-white text-[#1A080B] py-20 sm:py-28 lg:py-32 overflow-x-hidden overflow-y-hidden border-t border-[#9E071B]/12"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
        >
          {/* Editorial Media Column — Storefront + Shop Owners Showcase (slides in from right) */}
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
            <div className="relative p-3.5 sm:p-5 border-2 border-[#D97706] bg-[#8B0018] shadow-[0_24px_60px_rgba(139,0,24,0.22)] space-y-4">
              {/* Decorative Inner Gold Corners */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-1.5 border border-[#FFD447]/35"
              />

              {/* 1. Shop Front Side Frame (exact 2:1 natural aspect ratio to fit entire storefront sign & entrance) */}
              <div className="relative border border-[#FFD447]/70 bg-[#5C0410] overflow-hidden shadow-md">
                {!frontError ? (
                  <div className="relative aspect-[2/1] w-full overflow-hidden">
                    <img
                      ref={frontImgRef}
                      src="/media/shop-front.jpg"
                      alt="Subam Pattu Center Showroom Storefront in Siruvanthadu"
                      onLoad={() => setFrontLoaded(true)}
                      onError={() => setFrontError(true)}
                      className={`h-full w-full object-cover object-center transition-all duration-700 hover:scale-[1.03] ${
                        frontLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    {!frontLoaded && (
                      <div className="absolute inset-0">
                        <EditorialSilkPlate
                          title="Subam Pattu Center"
                          subtitle="Showroom Front View"
                          label="Siruvanthadu"
                          tone="maroon"
                          aspectClassName="h-full w-full"
                        />
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#3B020A]/80 to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.2em] font-bold">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#5C0410]/90 border border-[#FFD447]/60 text-[#FFD447]">
                        <Store className="w-3 h-3" />
                        Showroom Front
                      </span>
                      <span className="px-2.5 py-1 bg-[#FFD447] text-[#5C0410]">
                        Bazzar St &middot; Siruvanthadu
                      </span>
                    </div>
                  </div>
                ) : (
                  <EditorialSilkPlate
                    title="Subam Pattu Center"
                    subtitle="Showroom Front View"
                    label="Siruvanthadu"
                    tone="maroon"
                    aspectClassName="aspect-[2/1] w-full"
                  />
                )}
              </div>

              {/* 2. Shop Owners Portrait Frame (exact 3:4 natural aspect ratio, zero cropping) */}
              <div className="relative border border-[#FFD447]/70 bg-[#5C0410] overflow-hidden shadow-md">
                {!ownersError ? (
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    <img
                      ref={ownersImgRef}
                      src="/media/shop-owners.jpg"
                      alt="Subam Pattu Center Proprietors V. Kaliyaperumal and S.K.M. Murugan inside the showroom"
                      onLoad={() => setOwnersLoaded(true)}
                      onError={() => setOwnersError(true)}
                      className={`h-full w-full object-cover object-top transition-all duration-700 hover:scale-[1.03] ${
                        ownersLoaded ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    {!ownersLoaded && (
                      <div className="absolute inset-0">
                        <EditorialSilkPlate
                          title="Our Leadership"
                          subtitle="V. Kaliyaperumal & S.K.M. Murugan"
                          label="Our Story"
                          tone="maroon"
                          aspectClassName="h-full w-full"
                        />
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#3B020A]/85 via-[#3B020A]/30 to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-[10px] uppercase tracking-[0.18em] font-bold">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#5C0410]/90 border border-[#FFD447]/60 text-[#FFD447]">
                        <Users className="w-3 h-3" />
                        Showroom Leadership
                      </span>
                      <span className="px-2.5 py-1 bg-[#FFFDF8]/95 text-[#5C0410]">
                        {SITE_CONFIG.proprietor} &amp; {SITE_CONFIG.leader}
                      </span>
                    </div>
                  </div>
                ) : (
                  <EditorialSilkPlate
                    title="Our Leadership"
                    subtitle={`${SITE_CONFIG.proprietor} & ${SITE_CONFIG.leader}`}
                    label="Our Story"
                    tone="maroon"
                    aspectClassName="aspect-[3/4] w-full"
                  />
                )}
              </div>

              {/* Bottom Gold Heritage Plaque */}
              <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em] text-[#FFD447] font-semibold">
                <span>Siruvanthadu Heritage Showroom</span>
                <span className="px-2.5 py-0.5 bg-[#FFD447] text-[#5C0410] font-bold">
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
              Welcome to Subam Pattu Center, trusted by families as the best
              pattu saree shop in Siruvanthadu for authentic Siruvanthadu pattu
              sarees and Indian handloom traditions. Every silk saree represents
              elegance, craftsmanship, and celebration — curated for weddings,
              muhurthams, festivals, and cherished family occasions.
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
