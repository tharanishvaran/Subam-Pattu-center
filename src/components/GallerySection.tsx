import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, ImagePlus, X } from 'lucide-react';
import { useShowroom } from '../context/ShowroomContext';
import { EditorialSilkPlate } from './EditorialSilkPlate';

export const GallerySection: React.FC = () => {
  const { galleryPhotos, openMediaStudio } = useShowroom();
  const gridRef = useRef<HTMLDivElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [galleryEntered, setGalleryEntered] = useState(false);

  const displayedPhotos = galleryPhotos.slice(0, 9);

  // Replayable IntersectionObserver for staggered waterfall lift on gallery grid
  useEffect(() => {
    const gridEl = gridRef.current;
    if (!gridEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setGalleryEntered(entry.isIntersecting);
        });
      },
      { threshold: 0.12 }
    );
    observer.observe(gridEl);

    return () => observer.disconnect();
  }, [displayedPhotos.length]);

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || displayedPhotos.length === 0) return null;
      return (prev - 1 + displayedPhotos.length) % displayedPhotos.length;
    });
  }, [displayedPhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || displayedPhotos.length === 0) return null;
      return (prev + 1) % displayedPhotos.length;
    });
  }, [displayedPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto =
    lightboxIndex !== null ? displayedPhotos[lightboxIndex] ?? null : null;

  return (
    <section
      id="gallery"
      style={{ overflowX: 'hidden' }}
      className="scroll-mt-16 bg-white text-[#1A080B] py-20 sm:py-28 lg:py-32 border-t border-[#9E071B]/12 overflow-x-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b-2 border-[#D97706]">
          <div>
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-[#9E071B] font-bold">
              <span className="h-[2px] w-8 bg-[#D97706]" />
              <span>Visual Archive</span>
            </div>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold tracking-wide text-[#9E071B]">
              Showroom Gallery
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-[#5C0410] leading-relaxed">
            An editorial lookbook of our curated silk saree photography. Select
            any saree to inspect in full-screen lightbox view.
          </p>
        </div>

        {displayedPhotos.length > 0 ? (
          <div
            ref={gridRef}
            className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            {displayedPhotos.map((photo, index) => {
              const aspectClass =
                photo.aspect === 'tall'
                  ? 'aspect-[3/4]'
                  : photo.aspect === 'landscape'
                    ? 'aspect-[4/3]'
                    : 'aspect-[4/5]';

              return (
                <div
                  key={photo.id}
                  style={{
                    opacity: galleryEntered ? 1 : 0,
                    transform: galleryEntered
                      ? 'translate3d(0, 0, 0)'
                      : 'translate3d(0, 50px, 0)',
                    transition:
                      'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.7s ease',
                    transitionDelay: galleryEntered ? `${index * 80}ms` : '0ms',
                  }}
                  className="break-inside-avoid will-change-transform"
                >
                  <figure
                    onClick={() => openLightbox(index)}
                    className="group relative overflow-hidden border-2 border-[#FFD447] bg-[#8B0018] cursor-pointer shadow-md"
                  >
                  <div className={`${aspectClass} w-full overflow-hidden`}>
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#5C0410]/85 via-transparent to-transparent lg:bg-[#5C0410]/0 lg:group-hover:bg-[#5C0410]/55 transition-colors duration-300 flex items-end justify-between p-4 opacity-100 lg:opacity-0 lg:group-hover:opacity-100">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#FFD447] font-bold">
                        {photo.category}
                      </p>
                      <figcaption className="font-display text-base sm:text-lg font-bold text-[#FFF8DC]">
                        {photo.alt}
                      </figcaption>
                    </div>
                    <span className="p-2 bg-[#FFD447] text-[#5C0410]">
                      <Expand className="w-4 h-4" />
                    </span>
                  </div>
                </figure>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <EditorialSilkPlate
              title="Lookbook Frame I"
              subtitle="Portrait Editorial"
              label="Gallery Archive"
              tone="maroon"
              aspectClassName="aspect-[4/5]"
            />
            <EditorialSilkPlate
              title="Lookbook Frame II"
              subtitle="Masonry Showcase"
              label="Gallery Archive"
              tone="burgundy"
              aspectClassName="aspect-[4/5]"
            />
            <div className="border border-[#D6B66D]/45 bg-[#F4EBDD] p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#651B2B]">
                  Supplied Images Ready
                </p>
                <h3 className="font-display text-3xl text-[#541321]">
                  Upload Your Saree Gallery
                </h3>
                <p className="text-sm text-[#211A18]/80 leading-relaxed">
                  Add multiple saree or showroom photographs to activate the
                  responsive masonry gallery and full-screen lightbox viewer.
                </p>
              </div>
              <button
                type="button"
                onClick={openMediaStudio}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#541321] text-[#F8F3E9] hover:bg-[#651B2B] text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
              >
                <ImagePlus className="w-4 h-4 text-[#D6B66D]" />
                Add Gallery Photos
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[80] bg-[#5C0410]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery Lightbox"
        >
          <div className="flex items-center justify-between text-[#FFF8DC]">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#FFD447] font-bold">
                {activePhoto.category} &middot; {lightboxIndex + 1} /{' '}
                {displayedPhotos.length}
              </p>
              <p className="font-display text-xl sm:text-2xl font-bold text-[#FFD447]">
                {activePhoto.alt}
              </p>
            </div>
            <button
              type="button"
              onClick={closeLightbox}
              className="p-2.5 border border-[#FFD447] text-[#FFD447] hover:bg-[#FFD447] hover:text-[#5C0410] transition-colors cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 min-h-0 flex items-center justify-center my-4">
            {displayedPhotos.length > 1 && (
              <button
                type="button"
                onClick={showPrev}
                className="absolute left-1 sm:left-4 z-10 p-3 bg-[#8B0018] border border-[#FFD447] text-[#FFD447] hover:bg-[#FFD447] hover:text-[#5C0410] transition-colors cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-full max-w-full object-contain border-2 border-[#FFD447]/60"
            />

            {displayedPhotos.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                className="absolute right-1 sm:right-4 z-10 p-3 bg-[#8B0018] border border-[#FFD447] text-[#FFD447] hover:bg-[#FFD447] hover:text-[#5C0410] transition-colors cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="text-center text-[11px] uppercase tracking-[0.22em] text-[#FFD447]/85 font-semibold">
            Use arrow keys or buttons to navigate &middot; Press Esc to close
          </div>
        </div>
      )}
    </section>
  );
};
