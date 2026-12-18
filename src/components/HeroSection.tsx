import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, Play } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { useShowroom } from '../context/ShowroomContext';

const SILK_RIBBON_ITEMS = [
  'Kanchipuram Silk Sarees',
  'Bridal Silk Sarees',
  'Banarasi Sarees',
  'Traditional Silk Sarees',
  'Designer Sarees',
  'Festive Collection',
  'Open All Days Including Sunday',
];

export const HeroSection: React.FC = () => {
  const { mediaUrls } = useShowroom();
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [videoReady, setVideoReady] = useState(false);
  const [videoUnavailable, setVideoUnavailable] = useState(false);
  const [posterAvailable, setPosterAvailable] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  useEffect(() => {
    setVideoReady(false);
    setVideoUnavailable(false);
    setAutoplayBlocked(false);
  }, [mediaUrls.heroVideoUrl]);

  useEffect(() => {
    if (!mediaUrls.heroPosterUrl) {
      setPosterAvailable(false);
      return;
    }
    let active = true;
    const img = new Image();
    img.onload = () => {
      if (active) setPosterAvailable(true);
    };
    img.onerror = () => {
      if (active) setPosterAvailable(false);
    };
    img.src = mediaUrls.heroPosterUrl;
    return () => {
      active = false;
    };
  }, [mediaUrls.heroPosterUrl]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoUnavailable) return;

    let cancelled = false;

    const playMutedVideo = async () => {
      if (cancelled) return;
      try {
        video.muted = true;
        video.volume = 0;
        await video.play();
        if (!cancelled) setAutoplayBlocked(false);
      } catch {
        if (!cancelled) setAutoplayBlocked(true);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && video.paused) {
        playMutedVideo();
      }
    };

    if (video.readyState >= 2) {
      playMutedVideo();
    } else {
      video.addEventListener('canplay', playMutedVideo, { once: true });
    }
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      cancelled = true;
      video.removeEventListener('canplay', playMutedVideo);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [mediaUrls.heroVideoUrl, videoUnavailable]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleManualPlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      video.muted = true;
      video.volume = 0;
      await video.play();
      setAutoplayBlocked(false);
    } catch {
      setAutoplayBlocked(true);
    }
  };

  return (
    <div id="home" className="relative w-full">
      {/* Full-Screen Opening Video Stage on BOTH Mobile (fits full 16:9 width cleanly) and Laptop (100vh) */}
      <section
        ref={heroRef}
        className="relative min-h-[100svh] lg:h-[100vh] w-full overflow-hidden bg-[#4D030E] text-[#FFF9E6] flex flex-col justify-between pt-20 pb-20 lg:block lg:p-0"
      >
        {/* Subtle Ambient Backdrop on Mobile Portrait Behind 16:9 Stage */}
        {posterAvailable && (
          <img
            src={mediaUrls.heroPosterUrl}
            alt=""
            aria-hidden="true"
            className="lg:hidden pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 blur-xl scale-110"
          />
        )}

        {/* Top Navbar Readability Scrim */}
        <div
          className="pointer-events-none absolute top-0 inset-x-0 h-28 z-20 bg-gradient-to-b from-[#4D030E]/85 via-[#4D030E]/35 to-transparent"
          aria-hidden="true"
        />

        {/* Video Stage: Full-width 16:9 fit on mobile so "Subam" is 100% unclipped; full-bleed cover on desktop */}
        <div className="relative z-10 flex-1 flex items-center justify-center lg:static lg:block lg:h-full lg:w-full">
          <div className="relative w-full aspect-video max-h-[54svh] lg:aspect-auto lg:max-h-none lg:h-full lg:w-full overflow-hidden border-y border-[#F7C948]/35 lg:border-0 bg-[#3B020A] lg:bg-transparent shadow-[0_18px_50px_rgba(0,0,0,0.5)] lg:shadow-none">
            {/* Fallback Poster if Mobile Blocks Autoplay */}
            {posterAvailable &&
              (!videoReady || autoplayBlocked || videoUnavailable) && (
                <img
                  src={mediaUrls.heroPosterUrl}
                  alt="Subam Pattu Center Opening Showcase"
                  className="absolute inset-0 h-full w-full object-contain lg:object-cover object-center"
                />
              )}

            {/* Full-Screen Opening Video */}
            {!videoUnavailable && (
              <video
                ref={videoRef}
                key={mediaUrls.heroVideoUrl}
                src={mediaUrls.heroVideoUrl}
                poster={posterAvailable ? mediaUrls.heroPosterUrl : undefined}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label="Subam Pattu Center Opening Video"
                onCanPlay={() => setVideoReady(true)}
                onLoadedData={() => setVideoReady(true)}
                onPlaying={() => {
                  setVideoReady(true);
                  setAutoplayBlocked(false);
                }}
                onError={() => {
                  setVideoUnavailable(true);
                  setVideoReady(false);
                }}
                className={`absolute inset-0 h-full w-full transition-opacity duration-700 object-contain lg:object-cover object-center ${
                  videoReady || !posterAvailable ? 'opacity-100' : 'opacity-0'
                }`}
              />
            )}
          </div>
        </div>

        {/* Subtle Bottom Vignette for CTA Readability on Desktop */}
        <div
          className="hidden lg:block pointer-events-none absolute inset-x-0 bottom-0 h-52 z-10 bg-gradient-to-t from-[#4D030E]/90 via-[#5E0412]/45 to-transparent"
          aria-hidden="true"
        />

        {/* Fallback Play Trigger only when browser blocks muted autoplay */}
        {!videoUnavailable && autoplayBlocked && (
          <div className="absolute top-20 right-4 sm:top-24 sm:right-6 lg:top-auto lg:bottom-8 lg:right-8 z-30 flex items-center">
            <button
              type="button"
              onClick={handleManualPlay}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#F7C948] text-[#5E0412] text-[11px] uppercase tracking-[0.18em] font-semibold shadow-lg cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              Play Video
            </button>
          </div>
        )}

        {/* Bottom Overlay: Cleanly positioned below video on mobile, overlaid at bottom on laptop */}
        <div className="relative lg:absolute lg:inset-x-0 lg:bottom-7 z-20 px-4 sm:px-8 lg:px-12 pt-5 pb-2 lg:p-0">
          <div className="mx-auto max-w-7xl flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6">
            <div className="hero-reveal space-y-1 text-center lg:text-left">
              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#F7C948] font-semibold">
                {SITE_CONFIG.shortLocation} &middot; {SITE_CONFIG.sundayShopNote}
              </p>
              <h1 className="font-display text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-[0.16em] text-[#FFF9E6] drop-shadow">
                {SITE_CONFIG.brandName}
              </h1>
              <p className="font-editorial italic text-sm sm:text-lg lg:text-xl text-[#F7C948]">
                &ldquo;{SITE_CONFIG.tagline}&rdquo;
              </p>
            </div>

            <div className="hero-reveal flex flex-row items-center justify-center lg:justify-end gap-2.5 sm:gap-4 shrink-0">
              <button
                type="button"
                onClick={() => scrollToSection('try-the-look')}
                className="px-4 sm:px-7 py-3 sm:py-3.5 bg-[#F7C948] text-[#5E0412] hover:bg-[#FFE07D] text-[10px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.22em] font-semibold transition-colors cursor-pointer shadow-lg"
              >
                EXPLORE COLLECTION
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="px-4 sm:px-7 py-3 sm:py-3.5 border-2 border-[#F7C948] bg-[#5E0412]/75 text-[#FFF9E6] hover:bg-[#F7C948] hover:text-[#5E0412] text-[10px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.22em] font-semibold transition-colors cursor-pointer backdrop-blur-sm"
              >
                CONTACT SHOWROOM
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Down Cue */}
        <button
          type="button"
          onClick={() => scrollToSection('try-the-look')}
          className="hidden lg:inline-flex items-center gap-1.5 absolute bottom-2 left-1/2 -translate-x-1/2 z-20 text-[10px] uppercase tracking-[0.28em] text-[#F7C948]/90 hover:text-[#FFF9E6] transition-colors cursor-pointer"
          aria-label="Scroll to Try the Look"
        >
          <span>Scroll</span>
          <ArrowDown className="w-3 h-3 animate-bounce" />
        </button>
      </section>

      {/* Golden Yellow Silk Marquee Strip Immediately Below Full-Screen Hero */}
      <div className="relative z-10 border-t border-b border-[#F7C948] bg-[#F7C948] text-[#5E0412] py-2.5 overflow-hidden flex items-center">
        <div className="flex w-max animate-marquee-slow">
          {[...SILK_RIBBON_ITEMS, ...SILK_RIBBON_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="inline-flex items-center gap-6 px-6 text-[11px] uppercase tracking-[0.28em] font-semibold whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="text-[#8B0018]" aria-hidden="true">
                &#10022;
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
