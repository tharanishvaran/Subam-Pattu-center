import React, { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Eye, ImagePlus, MessageSquare, Sparkles } from 'lucide-react';
import {
  CATEGORY_EDITORIAL_META,
  SAREE_CATEGORIES,
} from '../data/catalog';
import { useShowroom } from '../context/ShowroomContext';
import { EditorialSilkPlate } from './EditorialSilkPlate';

gsap.registerPlugin(ScrollTrigger);

export const CollectionsSection: React.FC = () => {
  const {
    products,
    openProductDetail,
    requestEnquiry,
    openMediaStudio,
    selectedCollectionCategory: selectedCategory,
    setSelectedCollectionCategory: setSelectedCategory,
  } = useShowroom();
  const sectionRef = useRef<HTMLElement>(null);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'All') return products;
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { All: products.length };
    SAREE_CATEGORIES.forEach((cat) => {
      map[cat] = products.filter((p) => p.category === cat).length;
    });
    return map;
  }, [products]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.collections-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 88%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="scroll-mt-16 bg-gradient-to-b from-[#FFEFB3] via-[#FFF6D1] to-[#FFE89E] text-[#5C0410] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="collections-reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b-2 border-[#D97706]">
          <div>
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9E071B] font-bold">
              <span className="h-[2px] w-8 bg-[#D97706]" />
              <span>Saree Collections</span>
            </div>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-wide text-[#9E071B]">
              The Six Silk Editions
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#5C0410] leading-relaxed">
            Explore our six signature saree categories crafted for weddings,
            bridal occasions, festivals, and cherished celebrations.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          className="collections-reveal mt-8 flex items-center gap-2 sm:gap-3 overflow-x-auto pb-2 luxury-scrollbar"
          role="tablist"
          aria-label="Saree categories"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => setSelectedCategory('All')}
            className={`shrink-0 px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] border-2 font-bold transition-colors cursor-pointer ${selectedCategory === 'All'
              ? 'bg-[#9E071B] text-[#FFD447] border-[#9E071B]'
              : 'bg-[#FFF9DF] text-[#9E071B] border-[#D97706] hover:bg-[#FFD447]/35'
              }`}
          >
            All Categories ({categoryCounts.All})
          </button>

          {SAREE_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 px-4 py-2.5 text-[11px] uppercase tracking-[0.2em] border-2 font-bold transition-colors cursor-pointer ${selectedCategory === category
                ? 'bg-[#9E071B] text-[#FFD447] border-[#9E071B]'
                : 'bg-[#FFF9DF] text-[#9E071B] border-[#D97706] hover:bg-[#FFD447]/35'
                }`}
            >
              {category} ({categoryCounts[category] ?? 0})
            </button>
          ))}
        </div>

        {/* Supplied Products Grid OR Tasteful Editorial Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group bg-[#9E071B] text-[#FFF9DF] border-2 border-[#FFD447] flex flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_54px_rgba(139,0,24,0.28)]"
              >
                <div
                  className="relative aspect-[4/5] w-full overflow-hidden bg-[#5C0410] cursor-pointer"
                  onClick={() => openProductDetail(product)}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-[#FFD447] px-3 py-1 shadow">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#5C0410] font-bold">
                      {product.category}
                    </span>
                  </div>
                  {!product.available && (
                    <div className="absolute top-3 right-3 bg-[#5C0410] px-3 py-1 border border-[#FFD447]">
                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#FFD447] font-semibold">
                        By Request
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#FFD447] leading-snug">
                      {product.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#FFF3C4] leading-relaxed line-clamp-3">
                      {product.description}
                    </p>
                    {product.price && (
                      <p className="mt-3 text-sm font-bold tracking-wide text-[#FFD447]">
                        {product.price}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-[#FFD447]/35 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => openProductDetail(product)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 border border-[#FFD447] text-[#FFD447] hover:bg-[#FFD447] hover:text-[#5C0410] text-[11px] uppercase tracking-[0.18em] font-bold transition-colors cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View Details
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        requestEnquiry({
                          category: product.category,
                          productName: product.name,
                        })
                      }
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 bg-[#FFD447] text-[#5C0410] hover:bg-[#FFE885] text-[11px] uppercase tracking-[0.18em] font-bold transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#D6B66D]" />
                      Enquire Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* Tasteful Editorial Category Showcase & Empty State (never invents products) */
          <div className="mt-12 space-y-10">
            {selectedCategory !== 'All' ? (
              <div className="border border-[#D6B66D]/45 bg-[#F4EBDD]/70 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5">
                  <EditorialSilkPlate
                    title={selectedCategory}
                    subtitle={
                      CATEGORY_EDITORIAL_META[selectedCategory].subtitle
                    }
                    label={CATEGORY_EDITORIAL_META[selectedCategory].occasion}
                    tone="maroon"
                    aspectClassName="aspect-[4/5]"
                  />
                </div>
                <div className="lg:col-span-7 space-y-5">
                  <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-[#651B2B]">
                    <Sparkles className="w-3.5 h-3.5 text-[#B8964D]" />
                    Showroom Curation
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl text-[#541321]">
                    {selectedCategory}
                  </h3>
                  <p className="text-sm sm:text-base text-[#211A18]/80 leading-relaxed max-w-xl">
                    Photographs for this category are awaiting upload. To ensure
                    you only view authentic sarees from Subam Pattu Center, we
                    do not display placeholder stock items. Visit our Siruvanthadu
                    showroom or send a direct enquiry for personal viewing.
                  </p>
                  <div className="pt-2 flex flex-wrap gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        requestEnquiry({ category: selectedCategory })
                      }
                      className="px-6 py-3 bg-[#541321] text-[#F8F3E9] hover:bg-[#651B2B] text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
                    >
                      Enquire for {selectedCategory}
                    </button>
                    <button
                      type="button"
                      onClick={openMediaStudio}
                      className="inline-flex items-center gap-2 px-6 py-3 border border-[#541321]/40 text-[#541321] hover:border-[#541321] text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
                    >
                      <ImagePlus className="w-4 h-4" />
                      Add Supplied Saree Photos
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
                  {SAREE_CATEGORIES.map((category, idx) => {
                    const meta = CATEGORY_EDITORIAL_META[category];
                    const tones = [
                      'maroon',
                      'burgundy',
                      'charcoal',
                      'maroon',
                      'charcoal',
                      'burgundy',
                    ] as const;
                    return (
                      <div
                        key={category}
                        className="group border border-[#D6B66D]/40 bg-[#F4EBDD]/60 flex flex-col justify-between transition-all duration-300 hover:border-[#D6B66D]"
                      >
                        <EditorialSilkPlate
                          title={category}
                          subtitle={meta.subtitle}
                          label={`0${idx + 1} · ${meta.occasion}`}
                          tone={tones[idx]}
                          aspectClassName="aspect-square"
                        />
                        <div className="p-5 flex items-center justify-between gap-3 border-t border-[#D6B66D]/30">
                          <span className="text-[11px] uppercase tracking-[0.18em] text-[#651B2B]">
                            Awaiting Supplied Photos
                          </span>
                          <button
                            type="button"
                            onClick={() => requestEnquiry({ category })}
                            className="text-[11px] uppercase tracking-[0.2em] text-[#541321] hover:text-[#B8964D] underline underline-offset-4 cursor-pointer"
                          >
                            Enquire
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="border border-[#D6B66D]/40 bg-[#F4EBDD]/50 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm text-[#211A18]/80">
                    Supplied saree photographs can be added permanently in{' '}
                    <code className="text-[#541321] font-medium">
                      src/data/catalog.ts
                    </code>{' '}
                    or previewed right now from your device.
                  </p>
                  <button
                    type="button"
                    onClick={openMediaStudio}
                    className="shrink-0 inline-flex items-center gap-2 px-5 py-2.5 bg-[#541321] text-[#F8F3E9] hover:bg-[#651B2B] text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer"
                  >
                    <ImagePlus className="w-3.5 h-3.5 text-[#D6B66D]" />
                    Upload Saree Photos
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
