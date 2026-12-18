import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Mail,
  MessageCircle,
  Pause,
  Phone,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { PICK_A_SELECTION_ITEMS, PickASelectionItem } from '../data/catalog';
import {
  SITE_CONFIG,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../config/siteConfig';
import { useShowroom } from '../context/ShowroomContext';

/** Tripled list allows seamless infinite horizontal glide without visual seam */
const LOOP_CARDS: PickASelectionItem[] = [
  ...PICK_A_SELECTION_ITEMS,
  ...PICK_A_SELECTION_ITEMS,
  ...PICK_A_SELECTION_ITEMS,
];

const SCROLL_PX_PER_SEC = 26;

export const PickASelectionSection: React.FC = () => {
  const { requestEnquiry, whatsappNumber } = useShowroom();

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const firstSetRef = useRef<HTMLDivElement>(null);

  const stepRafRef = useRef<number | null>(null);
  const offsetRef = useRef(0);
  const singleSetWidthRef = useRef(0);
  const isPausedRef = useRef(false);
  const isPointerDownRef = useRef(false);
  const dragStartedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovering, setIsHovering] = useState(false);
  const [entered, setEntered] = useState(false);
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});
  const [chatItem, setChatItem] = useState<PickASelectionItem | null>(null);
  const [chatName, setChatName] = useState('');
  const [chatPhone, setChatPhone] = useState('');
  const [chatMessage, setChatMessage] = useState('');
  const [chatStatus, setChatStatus] = useState<'idle' | 'sending' | 'sent' | 'fallback'>('idle');
  const [chatError, setChatError] = useState('');

  const hasFlippedCard = Object.values(flippedMap).some(Boolean) || Boolean(chatItem);

  const applyTransform = (rawOffset: number) => {
    const track = trackRef.current;
    const setW = singleSetWidthRef.current;
    if (!track || setW <= 0) return;

    let normalized = rawOffset % setW;
    if (normalized < 0) normalized += setW;
    offsetRef.current = normalized;
    track.style.transform = `translate3d(-${normalized.toFixed(2)}px, 0, 0)`;
  };

  // Replayable IntersectionObserver for Silk Unfold & Staggered Lift entrance
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setEntered(entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const measure = () => {
      if (firstSetRef.current) {
        const track = trackRef.current;
        const computedGap = track ? parseFloat(getComputedStyle(track).gap || '24') || 24 : 24;
        singleSetWidthRef.current = firstSetRef.current.offsetWidth + computedGap;
      }
    };

    measure();
    window.addEventListener('resize', measure);

    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;

      if (singleSetWidthRef.current <= 0) {
        measure();
      }

      if (
        isPlaying &&
        !isPausedRef.current &&
        !isPointerDownRef.current &&
        !hasFlippedCard &&
        singleSetWidthRef.current > 0
      ) {
        applyTransform(offsetRef.current + SCROLL_PX_PER_SEC * dt);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', measure);
      window.cancelAnimationFrame(rafId);
      if (stepRafRef.current !== null) window.cancelAnimationFrame(stepRafRef.current);
    };
  }, [isPlaying, hasFlippedCard]);

  useEffect(() => {
    isPausedRef.current = isHovering;
  }, [isHovering]);

  // Global drag tracking so horizontal moving never stalls when paused or leaving edges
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

  // Trackpad two-finger horizontal swipe & Shift+Wheel support (works while playing or paused)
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

  // Do NOT call setPointerCapture on pointerDown — capturing on the parent
  // viewport swallows native click events aimed at child saree cards.
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if ((e.target as HTMLElement).closest('a, button[data-card-action="true"]')) return;
    isPointerDownRef.current = true;
    dragStartedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
  };

  const stepCarousel = (direction: -1 | 1) => {
    if (stepRafRef.current !== null) {
      window.cancelAnimationFrame(stepRafRef.current);
    }

    const stepSize = 290;
    const start = offsetRef.current;
    const target = start + direction * stepSize;
    const duration = 420;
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

  const handleToggleFlip = (cardKey: string) => {
    if (dragStartedRef.current) {
      dragStartedRef.current = false;
      return;
    }
    setFlippedMap((prev) => ({
      ...prev,
      [cardKey]: !prev[cardKey],
    }));
  };

  const handleOpenChat = (item: PickASelectionItem) => {
    const whatsappHref = buildWhatsAppUrl(
      whatsappNumber,
      `Hello Subam Pattu Center, I would like to enquire about the ${item.name} (${item.weaveNote}).`
    );
    if (whatsappHref) {
      window.open(whatsappHref, '_blank', 'noopener,noreferrer');
      return;
    }

    setChatItem(item);
    setChatMessage(`Hello Subam Pattu Center, please share details & availability for ${item.name}.`);
    setChatStatus('idle');
    setChatError('');
  };

  const handleSubmitQuickChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatItem) return;

    const cleanName = chatName.trim();
    const cleanPhone = chatPhone.trim();
    const cleanMsg = chatMessage.trim();

    if (!cleanName || !cleanPhone) {
      setChatError('Please enter your name and phone number so we can reach you.');
      return;
    }

    setChatError('');
    setChatStatus('sending');

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: cleanName,
          phoneNumber: cleanPhone,
          email: '',
          sareeCategory: chatItem.category,
          message: cleanMsg,
        }),
      });
      if (!response.ok) {
        throw new Error('Server unavailable');
      }
      setChatStatus('sent');
    } catch {
      setChatStatus('fallback');
    }
  };

  return (
    <section
      ref={sectionRef}
      id="pick-a-selection"
      style={{ overflowX: 'hidden' }}
      className="relative bg-white text-[#1A080B] py-14 sm:py-20 overflow-x-hidden overflow-y-hidden border-t border-[#9E071B]/12"
    >
      {/* Top Silk Unfold Gold & Crimson Line */}
      <div
        style={{
          transform: entered ? 'scaleX(1)' : 'scaleX(0)',
          transition: 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="pointer-events-none absolute top-0 inset-x-0 h-[3px] origin-center bg-gradient-to-r from-[#D97706] via-[#9E071B] to-[#D97706]"
        aria-hidden="true"
      />

      {/* Section Heading & Subtitle Entrance */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div
          style={{
            opacity: entered ? 1 : 0,
            transform: entered
              ? 'translate3d(0, 0, 0)'
              : 'translate3d(0, 24px, 0)',
            transition:
              'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease',
          }}
        >
          <span className="inline-block text-[11px] uppercase tracking-[0.26em] font-semibold text-[#9E071B] mb-2">
            Signature Weaves &amp; Drapes
          </span>
          <h2 className="font-sans text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.03] text-[#1A080B]">
            Pick a{' '}
            <span className="bg-gradient-to-r from-[#B90E1C] via-[#D97706] to-[#E8A10C] bg-clip-text text-transparent">
              Selection
            </span>
          </h2>
        </div>

        <div
          style={{
            opacity: entered ? 1 : 0,
            transform: entered
              ? 'translate3d(0, 0, 0)'
              : 'translate3d(0, 24px, 0)',
            transition:
              'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease',
            transitionDelay: entered ? '90ms' : '0ms',
          }}
          className="sm:text-right text-[11.5px] sm:text-xs text-[#6E494D] leading-relaxed max-w-xs"
        >
          <p>Click any saree image to flip for weave details.</p>
          <p>Hover to pause, drag or swipe horizontally anytime, or call &amp; chat to enquire.</p>
        </div>
      </div>

      {/* Horizontal Sliding Viewport */}
      <div
        ref={viewportRef}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        onPointerDown={handlePointerDown}
        onDragStart={(e) => e.preventDefault()}
        className="relative w-full overflow-hidden py-8 cursor-grab active:cursor-grabbing select-none touch-pan-y"
        aria-label="Pick a Selection Saree Showcase Carousel"
      >
        {/* Subtle edge fades against white page */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-white to-transparent z-30" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-white to-transparent z-30" />

        <div
          ref={trackRef}
          className="flex items-stretch gap-5 sm:gap-6 will-change-transform pl-4 sm:pl-8"
        >
          {/* Reference set for exact width measurement */}
          <div ref={firstSetRef} className="flex items-stretch gap-5 sm:gap-6 flex-shrink-0">
            {PICK_A_SELECTION_ITEMS.map((item, idx) => {
              const cardKey = `s1-${item.id}`;
              return (
                <div
                  key={cardKey}
                  style={{
                    opacity: entered ? 1 : 0,
                    transform: entered
                      ? 'translate3d(0, 0, 0) scale(1) rotate(0deg)'
                      : 'translate3d(0, 40px, 0) scale(0.95) rotate(-1.5deg)',
                    transition:
                      'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s ease',
                    transitionDelay: entered ? `${idx * 100}ms` : '0ms',
                  }}
                  className="flex-shrink-0 will-change-transform"
                >
                  <SelectionCard
                    cardKey={cardKey}
                    item={item}
                    isFlipped={Boolean(flippedMap[cardKey])}
                    onToggleFlip={handleToggleFlip}
                    onOpenChat={handleOpenChat}
                    onOpenContact={() =>
                      requestEnquiry({ category: item.category, productName: item.name })
                    }
                  />
                </div>
              );
            })}
          </div>

          {/* Seamless continuation copies */}
          {LOOP_CARDS.slice(PICK_A_SELECTION_ITEMS.length).map((item, idx) => {
            const cardKey = `s-loop-${idx}-${item.id}`;
            return (
              <div
                key={cardKey}
                style={{
                  opacity: entered ? 1 : 0,
                  transform: entered
                    ? 'translate3d(0, 0, 0) scale(1) rotate(0deg)'
                    : 'translate3d(0, 40px, 0) scale(0.95) rotate(-1.5deg)',
                  transition:
                    'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s ease',
                  transitionDelay: entered
                    ? `${Math.min(PICK_A_SELECTION_ITEMS.length + idx, 10) * 100}ms`
                    : '0ms',
                }}
                className="flex-shrink-0 will-change-transform"
              >
                <SelectionCard
                  cardKey={cardKey}
                  item={item}
                  isFlipped={Boolean(flippedMap[cardKey])}
                  onToggleFlip={handleToggleFlip}
                  onOpenChat={handleOpenChat}
                  onOpenContact={() =>
                    requestEnquiry({ category: item.category, productName: item.name })
                  }
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle Bottom Strip: Centered "THE COLLECTION" + Slide Controls */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="hidden sm:block text-xs text-[#6E494D] font-medium">
          Click any saree image to flip &bull; 6 Showroom Silk Selections
        </div>

        <p className="text-[11px] uppercase tracking-[0.34em] text-[#7D595D] font-semibold">
          The Collection
        </p>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => stepCarousel(-1)}
            className="w-9 h-9 rounded-full border border-[#9E071B]/25 bg-white text-[#5C0410] hover:bg-[#FFF4C4] hover:border-[#9E071B] flex items-center justify-center transition-colors"
            aria-label="Scroll Pick a Selection left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            className="px-3.5 h-9 rounded-full border border-[#9E071B]/25 bg-[#FFF4C4]/70 hover:bg-[#FFD447] text-[#5C0410] text-xs font-semibold flex items-center gap-1.5 transition-colors"
            aria-label={isPlaying ? 'Pause slow slide' : 'Resume slow slide'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isPlaying ? 'Sliding' : 'Paused'}</span>
          </button>

          <button
            type="button"
            onClick={() => stepCarousel(1)}
            className="w-9 h-9 rounded-full border border-[#9E071B]/25 bg-white text-[#5C0410] hover:bg-[#FFF4C4] hover:border-[#9E071B] flex items-center justify-center transition-colors"
            aria-label="Scroll Pick a Selection right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Quick Chat Enquiry Modal triggered from flipped card Chat button */}
      {chatItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
          onClick={() => setChatItem(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-[#FFF9E6] border-2 border-[#FFD447] shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden text-[#5C0410]"
          >
            <div className="bg-gradient-to-r from-[#8B0018] to-[#5C0410] text-[#FFD447] px-5 py-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] font-bold text-[#FFE89E]">
                  Showroom Quick Chat
                </p>
                <h3 className="font-display text-lg font-bold text-[#FFD447] leading-tight">
                  {chatItem.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setChatItem(null)}
                aria-label="Close chat enquiry"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FFD447] text-[#FFD447] hover:text-[#5C0410] flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitQuickChat} className="p-5 space-y-3.5">
              {chatStatus === 'sent' ? (
                <div className="rounded-xl bg-[#8B0018] text-[#FFF8DC] p-4 text-center space-y-2">
                  <p className="font-display text-base font-bold text-[#FFD447]">
                    Enquiry Received!
                  </p>
                  <p className="text-xs leading-relaxed">
                    Thank you, {chatName}. Our showroom team in Siruvanthadu will reach you shortly at{' '}
                    {chatPhone}.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.16em] font-bold mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={chatName}
                        onChange={(e) => setChatName(e.target.value)}
                        placeholder="e.g. Lakshmi"
                        className="w-full rounded-lg border border-[#9E071B]/30 bg-white px-3 py-2 text-sm text-[#1A080B] focus:outline-none focus:border-[#9E071B]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.16em] font-bold mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={chatPhone}
                        onChange={(e) => setChatPhone(e.target.value)}
                        placeholder="e.g. 98765 43210"
                        className="w-full rounded-lg border border-[#9E071B]/30 bg-white px-3 py-2 text-sm text-[#1A080B] focus:outline-none focus:border-[#9E071B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-[0.16em] font-bold mb-1">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                      className="w-full rounded-lg border border-[#9E071B]/30 bg-white px-3 py-2 text-sm text-[#1A080B] focus:outline-none focus:border-[#9E071B]"
                    />
                  </div>

                  {chatError && (
                    <p className="text-xs font-semibold text-[#9E071B]">{chatError}</p>
                  )}

                  {chatStatus === 'fallback' && (
                    <div className="rounded-lg bg-[#FFD447]/30 border border-[#9E071B]/30 p-3 text-xs space-y-2">
                      <p>
                        Direct API server is offline. You can send this enquiry by email or call us directly:
                      </p>
                      <a
                        href={buildMailtoUrl({
                          subject: `Saree Enquiry: ${chatItem.name}`,
                          body: `Name: ${chatName}\nPhone: ${chatPhone}\nSaree: ${chatItem.name}\nMessage: ${chatMessage}`,
                        })}
                        className="inline-flex items-center gap-1.5 font-bold text-[#8B0018] underline"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Send via Email ({SITE_CONFIG.email})
                      </a>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="submit"
                      disabled={chatStatus === 'sending'}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-[#9E071B] hover:bg-[#8B0018] text-[#FFD447] font-bold text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {chatStatus === 'sending' ? 'Sending...' : 'Send Chat Enquiry'}
                    </button>

                    <a
                      href={`tel:${SITE_CONFIG.phones[0].tel}`}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3.5 rounded-xl bg-[#FFD447] hover:bg-[#FFE885] text-[#5C0410] font-bold text-xs uppercase tracking-[0.12em] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      {SITE_CONFIG.phones[0].display}
                    </a>
                  </div>
                </>
              )}
            </form>
          </div>
        </div>
      )}
    </section>
  );
};

interface SelectionCardProps {
  cardKey: string;
  item: PickASelectionItem;
  isFlipped: boolean;
  onToggleFlip: (cardKey: string) => void;
  onOpenChat: (item: PickASelectionItem) => void;
  onOpenContact: () => void;
}

const SelectionCard: React.FC<SelectionCardProps> = ({
  cardKey,
  item,
  isFlipped,
  onToggleFlip,
  onOpenChat,
  onOpenContact,
}) => {
  const primaryPhone = SITE_CONFIG.phones[0];
  const [imgReady, setImgReady] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setImgReady(true), 600);
    return () => window.clearTimeout(id);
  }, [item.image]);

  return (
    /* Pure perspective wrapper (no transform/overflow here so CSS 3D never flattens) */
    <article
      style={{ perspective: '1200px' }}
      className="group relative flex-shrink-0 w-[238px] sm:w-[264px] lg:w-[278px] h-[406px] sm:h-[444px] lg:h-[462px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2"
    >
      {/* Subtle hover-straightening tilt wrapper keeping preserve-3d */}
      <div
        style={{
          transformStyle: 'preserve-3d',
          transform: isFlipped ? 'rotate(0deg)' : `rotate(${item.tiltDeg}deg)`,
        }}
        className="w-full h-full hover:!rotate-0 transition-transform duration-300"
      >
        {/* 3D Flipper Container */}
        <div
          onClick={() => onToggleFlip(cardKey)}
          style={{
            transformStyle: 'preserve-3d',
            transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}
          role="button"
          tabIndex={0}
          aria-pressed={isFlipped}
          aria-label={
            isFlipped
              ? `${item.name} details — click to flip back`
              : `${item.name} — click saree image to flip and view details`
          }
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onToggleFlip(cardKey);
            }
          }}
          className="relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer rounded-[22px]"
        >
          {/* ================= FRONT FACE (Clean photo, NO + or flip icons) ================= */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(0deg)',
              background: item.cardGradient,
              pointerEvents: isFlipped ? 'none' : 'auto',
            }}
            className="absolute inset-0 rounded-[22px] overflow-hidden shadow-[0_14px_30px_rgba(92,4,16,0.16)] group-hover:shadow-[0_24px_48px_rgba(217,119,6,0.32),0_12px_28px_rgba(92,4,16,0.22)] transition-shadow duration-500 flex flex-col justify-between"
          >
            {/* Subtle radial top highlight */}
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                background:
                  'radial-gradient(circle at 50% 24%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0) 65%)',
              }}
            />

            {/* Bold Stacked Uppercase Card Headline */}
            <header className="relative z-0 pt-5 px-3.5 text-center pointer-events-none">
              <div className="font-sans font-black uppercase text-white tracking-[-0.025em] leading-[0.94] text-[1.42rem] sm:text-[1.62rem] lg:text-[1.72rem] drop-shadow-[0_2px_6px_rgba(0,0,0,0.2)]">
                <span className="block">{item.titleLine1}</span>
                <span className="block">{item.titleLine2}</span>
              </div>
            </header>

            {/* Transparent Model Portrait Cutout with Silk Shimmer Loader */}
            <div className="relative z-10 flex-1 flex items-end justify-center overflow-hidden -mt-6 px-2">
              <span
                className={`pointer-events-none absolute bottom-3 w-[135px] sm:w-[155px] h-[250px] sm:h-[285px] rounded-t-full rounded-b-2xl bg-white/15 animate-silk-shimmer transition-opacity duration-500 ${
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
                src={item.image}
                alt={item.name}
                draggable={false}
                loading="eager"
                onLoad={() => setImgReady(true)}
                onError={() => setImgReady(true)}
                className={`relative z-10 h-[312px] sm:h-[346px] lg:h-[364px] w-auto max-w-none object-contain object-bottom drop-shadow-[0_10px_18px_rgba(0,0,0,0.3)] transition-all duration-700 ease-out group-hover:scale-[1.04] ${
                  imgReady
                    ? 'opacity-100 scale-100 blur-0'
                    : 'opacity-0 scale-[0.94] blur-[4px]'
                }`}
              />
            </div>

            {/* Clean Bottom Saree Title Scrim (No + circled icon, no flip badge) */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-4 pb-3.5 pt-14 bg-gradient-to-t from-black/78 via-black/32 to-transparent">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFD447] leading-tight">
                {item.weaveNote}
              </p>
              <p className="text-[12.5px] sm:text-[13px] font-semibold text-white leading-snug truncate">
                {item.name}
              </p>
            </div>
          </div>

          {/* ================= BACK FACE (Saree Info + Contact & Chat) ================= */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
              pointerEvents: isFlipped ? 'auto' : 'none',
            }}
            className="absolute inset-0 rounded-[22px] overflow-hidden shadow-[0_22px_48px_rgba(92,4,16,0.3)] bg-gradient-to-b from-[#7B0416] via-[#5C0410] to-[#3B0209] border-2 border-[#FFD447]/70 text-[#FFF8DC] p-3.5 sm:p-4 flex flex-col justify-between"
          >
            {/* Back Top Header & Return to Saree Photo */}
            <div className="shrink-0">
              <div className="flex items-center justify-between gap-1.5 mb-2">
                <span className="inline-flex items-center gap-1 min-w-0 text-[9px] uppercase tracking-[0.12em] font-bold text-[#FFD447] bg-[#FFD447]/12 border border-[#FFD447]/35 px-2 py-0.5 rounded-full">
                  <Sparkles className="w-2.5 h-2.5 shrink-0" />
                  <span className="truncate">{item.weaveNote}</span>
                </span>

                <button
                  type="button"
                  data-card-action="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFlip(cardKey);
                  }}
                  aria-label={`Flip ${item.name} back to photo`}
                  className="shrink-0 inline-flex items-center gap-1 text-[9.5px] uppercase tracking-[0.12em] font-semibold text-[#FFF4C4] hover:text-[#FFD447] px-2 py-0.5 rounded-full border border-[#FFD447]/35 hover:border-[#FFD447] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-2.5 h-2.5" />
                  Back
                </button>
              </div>

              <h3 className="font-display text-[1.02rem] sm:text-[1.14rem] font-bold text-[#FFD447] leading-tight">
                {item.name}
              </h3>
              <p className="text-[9.5px] uppercase tracking-[0.16em] text-[#FFE89E]/85 mt-0.5 font-semibold truncate">
                {item.category}
              </p>
            </div>

            {/* Saree Information Details */}
            <div className="flex-1 min-h-0 my-1.5 flex flex-col justify-center gap-2 text-left overflow-hidden">
              <p className="text-[11px] sm:text-[11.5px] leading-snug text-[#FFF8DC]/95 line-clamp-3">
                {item.description}
              </p>

              {item.occasion && (
                <div className="rounded-lg bg-[#48030C]/85 border border-[#FFD447]/25 px-2.5 py-1.5">
                  <p className="text-[9px] uppercase tracking-[0.16em] text-[#FFD447] font-bold">
                    Ideal Occasion
                  </p>
                  <p className="text-[11px] text-[#FFF4C4] font-medium leading-tight mt-0.5">
                    {item.occasion}
                  </p>
                </div>
              )}

              <p className="text-[10px] text-[#FFE89E]/85 truncate">
                Showroom:{' '}
                <span className="text-[#FFD447] font-semibold">
                  {item.available ? 'In Stock — Siruvanthadu, TN' : 'Made to Order'}
                </span>
              </p>
            </div>

            {/* Contact & Chat Action Buttons */}
            <div className="shrink-0 pt-2 border-t border-[#FFD447]/25 flex flex-col gap-1.5">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  data-card-action="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenContact();
                  }}
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-[#FFD447] hover:bg-[#FFE885] text-[#5C0410] font-bold text-[10.5px] uppercase tracking-[0.12em] shadow transition-colors cursor-pointer"
                  aria-label={`Contact showroom about ${item.name}`}
                >
                  <Phone className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Contact</span>
                </button>

                <button
                  type="button"
                  data-card-action="true"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenChat(item);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl bg-[#9E071B] hover:bg-[#B80A21] text-[#FFD447] border border-[#FFD447]/70 font-bold text-[10.5px] uppercase tracking-[0.12em] shadow transition-colors cursor-pointer"
                  aria-label={`Chat & enquire about ${item.name}`}
                >
                  <MessageCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Chat</span>
                </button>
              </div>

              <a
                href={`tel:${primaryPhone.tel}`}
                data-card-action="true"
                onClick={(e) => e.stopPropagation()}
                className="w-full py-0.5 text-center text-[10px] font-semibold tracking-[0.12em] text-[#FFE89E] hover:text-[#FFD447] transition-colors"
              >
                Call Direct: {primaryPhone.display}
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};
