import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, MapPin, Pause, Phone, Play } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { SERVICES } from '../data/services';
import { cn, prefersReducedMotion } from '../lib/utils';

interface HeroProps {
  onExploreServices: () => void;
  onContactClick: () => void;
  onSelectService?: (serviceTitle: string) => void;
}

const PORTRAIT_HERO_QUERY = '(max-width: 767px), (orientation: portrait) and (max-width: 1023px)';

const HERO_MEDIA = {
  desktop: {
    webm: '/assets/aistudio/hero-studio-film.webm',
    mp4: '/assets/aistudio/hero-studio-film.mp4',
    posterWebp: '/assets/aistudio/hero-studio-poster.webp',
    posterJpg: '/assets/aistudio/hero-studio-poster.jpg',
    objectPositionClass: 'object-[center_45%]',
  },
  mobile: {
    webm: '/assets/aistudio/hero-studio-mobile.webm',
    mp4: '/assets/aistudio/hero-studio-mobile.mp4',
    posterWebp: '/assets/aistudio/hero-studio-mobile-poster.webp',
    posterJpg: '/assets/aistudio/hero-studio-mobile-poster.jpg',
    objectPositionClass: 'object-center',
  },
} as const;

const FLOATING_SERVICES = SERVICES;

export function Hero({
  onExploreServices,
  onContactClick,
  onSelectService,
}: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const typographyLayerRef = useRef<HTMLDivElement>(null);
  const cardsLayerRef = useRef<HTMLDivElement>(null);

  const reduced = prefersReducedMotion();
  const [isPortraitHero, setIsPortraitHero] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(PORTRAIT_HERO_QUERY).matches;
  });
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);

  const activeVariant = isPortraitHero ? 'mobile' : 'desktop';
  const activeMedia = HERO_MEDIA[activeVariant];

  // Switch between desktop (16:9) and mobile (9:16) compositions without downloading both
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;

    const mql = window.matchMedia(PORTRAIT_HERO_QUERY);
    const updateMatch = (matches: boolean) => {
      setIsPortraitHero((prev) => {
        if (prev !== matches) {
          setVideoReady(false);
          setVideoError(false);
          setIsPlaying(false);
        }
        return matches;
      });
    };

    updateMatch(mql.matches);
    const handleChange = (e: MediaQueryListEvent) => updateMatch(e.matches);

    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', handleChange);
      return () => mql.removeEventListener('change', handleChange);
    }

    mql.addListener(handleChange);
    return () => mql.removeListener(handleChange);
  }, []);

  // Scroll-driven depth & smooth transition into Services section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const scrollVideoY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 72]);
  const scrollVideoOpacity = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 0.32]);
  const scrollContentY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -30]);
  const scrollContentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, reduced ? 1 : 0.15]);

  // Video playback lifecycle, autoplay-block detection, and tab-visibility throttling
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reduced) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    if (userPaused) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    const attemptPlay = async () => {
      try {
        await video.play();
        setAutoplayBlocked(false);
        setIsPlaying(true);
      } catch {
        setAutoplayBlocked(true);
        setIsPlaying(false);
      }
    };

    void attemptPlay();

    const handleVisibilityChange = () => {
      const hidden = document.hidden;
      setTabHidden(hidden);
      if (hidden) {
        video.pause();
      } else if (!userPaused && !reduced) {
        void video.play().then(
          () => {
            setIsPlaying(true);
            setAutoplayBlocked(false);
          },
          () => {
            setAutoplayBlocked(true);
            setIsPlaying(false);
          }
        );
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [reduced, userPaused, activeVariant]);

  // Smooth, restrained 3D mouse parallax on fine-pointer desktop (disabled on touch)
  useEffect(() => {
    if (typeof window === 'undefined' || reduced) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const applyTransforms = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (typographyLayerRef.current) {
        typographyLayerRef.current.style.transform = `perspective(1400px) translate3d(${(currentX * 7).toFixed(2)}px, ${(currentY * 5).toFixed(2)}px, 24px)`;
      }
      if (cardsLayerRef.current) {
        cardsLayerRef.current.style.transform = `perspective(1400px) translate3d(${(currentX * 14).toFixed(2)}px, ${(currentY * 10).toFixed(2)}px, 42px) rotateX(${(-currentY * 1.2).toFixed(2)}deg) rotateY(${(currentX * 1.6).toFixed(2)}deg)`;
      }

      const settled =
        Math.abs(targetX - currentX) < 0.001 && Math.abs(targetY - currentY) < 0.001;

      if (!settled && !document.hidden) {
        rafId = requestAnimationFrame(applyTransforms);
      } else {
        rafId = 0;
      }
    };

    const scheduleFrame = () => {
      if (!rafId && !document.hidden) {
        rafId = requestAnimationFrame(applyTransforms);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
      scheduleFrame();
    };

    const handleMouseLeave = () => {
      targetX = 0;
      targetY = 0;
      scheduleFrame();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [reduced]);

  const handleTogglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      try {
        await video.play();
        setUserPaused(false);
        setAutoplayBlocked(false);
        setIsPlaying(true);
      } catch {
        setAutoplayBlocked(true);
      }
    } else {
      video.pause();
      setUserPaused(true);
      setIsPlaying(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      data-tab-hidden={tabHidden ? 'true' : 'false'}
      data-hero-variant={activeVariant}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#080A0C] pt-24 pb-8 sm:pt-28 sm:pb-10 lg:pb-14"
    >
      {/* Background Video & Fallback Layer (pointer-events-none so nav/clicks are never blocked) */}
      <motion.div
        style={{ y: scrollVideoY, opacity: scrollVideoOpacity }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="relative h-full w-full">
          {/* Immediate Frame 0 poster matching active breakpoint until video frames are ready (or on error / reduced motion) */}
          <picture
            key={activeVariant}
            className="pointer-events-none absolute inset-0 block h-full w-full"
          >
            <source srcSet={activeMedia.posterWebp} type="image/webp" />
            <img
              src={activeMedia.posterJpg}
              alt="H&M Car Polishing studio detailing film preview"
              fetchPriority="high"
              decoding="async"
              className={cn('h-full w-full object-cover', activeMedia.objectPositionClass)}
            />
          </picture>

          {!videoError && (
            <video
              key={activeVariant}
              ref={videoRef}
              poster={activeMedia.posterWebp}
              autoPlay={!reduced}
              muted
              loop
              playsInline
              preload={reduced ? 'none' : 'auto'}
              onLoadedData={() => setVideoReady(true)}
              onCanPlay={() => setVideoReady(true)}
              onPlaying={() => {
                setVideoReady(true);
                setIsPlaying(true);
                setAutoplayBlocked(false);
              }}
              onPause={() => setIsPlaying(false)}
              onError={() => setVideoError(true)}
              aria-label="H&M Car Polishing detailing and polishing showcase video"
              className={cn(
                'relative h-full w-full object-cover transition-opacity duration-300',
                activeMedia.objectPositionClass,
                videoReady ? 'opacity-100' : 'opacity-0'
              )}
            >
              <source src={activeMedia.webm} type="video/webm" />
              <source
                src={activeMedia.mp4}
                type="video/mp4"
                onError={() => setVideoError(true)}
              />
            </video>
          )}
        </div>

        {/* Crisp edge-only contrast protection (no blur, no light-sweep haze, vehicle center stays vivid) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(8,10,12,0.38)_0%,transparent_22%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(8,10,12,0.88)_0%,rgba(8,10,12,0.52)_28%,rgba(8,10,12,0.12)_56%,transparent_76%)]"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-[linear-gradient(to_right,rgba(8,10,12,0.68)_0%,rgba(8,10,12,0.28)_34%,transparent_58%)]"
        />
      </motion.div>

      {/* Clear centered play prompt over the video if browser autoplay is blocked */}
      {!videoError && autoplayBlocked && !isPlaying && (
        <div className="pointer-events-none absolute inset-x-0 top-24 z-20 flex justify-center px-6 sm:top-28">
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label="Play background studio video"
            className="group pointer-events-auto inline-flex min-h-[44px] items-center gap-2.5 rounded-sm border border-[#B69A6A] bg-[#080A0C]/85 px-5 py-2.5 text-xs font-semibold tracking-wider text-[#F5F5F3] uppercase shadow-lg transition-colors hover:bg-[#B69A6A] hover:text-[#080A0C] cursor-pointer"
          >
            <Play className="h-4 w-4 text-[#B69A6A] group-hover:text-current" aria-hidden="true" />
            <span>Play Video</span>
          </button>
        </div>
      )}

      {/* Foreground 3D Composition */}
      <motion.div
        style={{ y: scrollContentY, opacity: scrollContentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-6 lg:px-12"
      >
        <div className="grid grid-cols-1 items-end gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: 3D Typography & Primary CTAs */}
          <div ref={typographyLayerRef} className="max-w-2xl will-change-transform lg:col-span-7">
            <motion.p
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-3.5 sm:mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-wide text-[#C5CBD0]"
              style={{ textShadow: '0 2px 10px rgba(0, 0, 0, 0.85)' }}
            >
              <span>{BUSINESS_INFO.name}</span>
              <span aria-hidden="true" className="text-[#B69A6A]">·</span>
              <span>Al Quoz Industrial Area 3</span>
              <span aria-hidden="true" className="text-[#B69A6A]">·</span>
              <span>Dubai</span>
            </motion.p>

            <motion.h1
              initial={reduced ? false : { opacity: 0, y: 26, rotateX: 12 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-semibold tracking-tight text-[#F5F5F3] [text-wrap:balance] [transform-style:preserve-3d]"
              style={{
                fontSize: 'clamp(2.15rem, 5vw, 4.6rem)',
                lineHeight: 1.04,
                textShadow:
                  '0 14px 34px rgba(0, 0, 0, 0.82), 0 2px 8px rgba(0, 0, 0, 0.9)',
              }}
            >
              Car Polishing, Detailing &amp; Paint Care in Dubai.
            </motion.h1>

            <motion.p
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 sm:mt-5 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-[#E2E6EA]"
              style={{ textShadow: '0 2px 14px rgba(0,0,0,0.88)' }}
            >
              Interior and exterior detailing, polishing, paint correction, vehicle wrapping, and dent and scratch care in Al Quoz—contact us directly to discuss your car.
            </motion.p>

            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-3.5"
            >
              <button
                type="button"
                onClick={onExploreServices}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-sm bg-[#B69A6A] px-6 sm:px-7 py-3 sm:py-3.5 text-xs font-semibold tracking-wider text-[#080A0C] uppercase shadow-[0_12px_30px_rgba(0,0,0,0.45)] transition-colors duration-150 hover:bg-[#C7AC7C] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Our Services</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#C5CBD0]/40 bg-[#121619]/85 px-6 sm:px-7 py-3 sm:py-3.5 text-xs font-semibold tracking-wider text-[#F5F5F3] uppercase transition-colors duration-150 hover:border-[#B69A6A] hover:text-[#B69A6A] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Contact Us
              </button>

              {!videoError && (autoplayBlocked || reduced || userPaused || isPlaying) && (
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? 'Pause studio background film' : 'Play studio background film'}
                  className={cn(
                    'inline-flex min-h-[44px] items-center gap-2 rounded-sm border px-4 py-3 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer',
                    autoplayBlocked
                      ? 'border-[#B69A6A] bg-[#080A0C]/90 text-[#B69A6A] hover:bg-[#B69A6A] hover:text-[#080A0C]'
                      : 'border-white/20 bg-[#080A0C]/75 text-[#C5CBD0] hover:border-[#B69A6A]/60 hover:text-[#F5F5F3]'
                  )}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pause Film</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Play Studio Film</span>
                    </>
                  )}
                </button>
              )}
            </motion.div>
          </div>

          {/* Right Column: Floating Service Cards (sharp opaque cards, no backdrop-blur haze) */}
          <motion.div
            ref={cardsLayerRef}
            initial={reduced ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-2.5 sm:gap-3 will-change-transform lg:col-span-5"
          >
            {FLOATING_SERVICES.map((service, idx) => {
              const isFifth = idx === FLOATING_SERVICES.length - 1;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => {
                    if (onSelectService) {
                      onSelectService(service.title);
                    } else {
                      onExploreServices();
                    }
                  }}
                  style={{
                    animationDelay: `${idx * 0.9}s`,
                  }}
                  className={cn(
                    'hero-float-card group relative flex flex-col justify-between rounded-sm border border-white/15 bg-[#080A0C]/78 p-3 text-left shadow-[0_18px_42px_rgba(0,0,0,0.55)] transition-[transform,border-color,background-color] duration-200 ease-out hover:-translate-y-1 hover:border-[#B69A6A]/70 hover:bg-[#121619]/92 cursor-pointer sm:p-4',
                    isFifth && 'col-span-2'
                  )}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#C5CBD0]">
                    <span className="font-mono tabular-nums text-[#B69A6A]">
                      {service.index}
                    </span>
                    <ArrowDownRight
                      className="h-3.5 w-3.5 text-[#C5CBD0]/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#B69A6A]"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="mt-2 sm:mt-2.5">
                    <p className="font-display text-sm font-medium text-[#F5F5F3] sm:text-base">
                      {service.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#C5CBD0]/85">{service.subtitle}</p>
                  </div>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Location & Contact Strip */}
        <motion.div
          initial={reduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.36 }}
          className="mt-10 flex flex-col gap-4 border-t border-white/15 pt-5 text-xs text-[#C5CBD0] sm:flex-row sm:items-center sm:justify-between lg:mt-14"
        >
          <a
            href={BUSINESS_INFO.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 transition-colors hover:text-[#F5F5F3]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#B69A6A] shrink-0" aria-hidden="true" />
            <span>{BUSINESS_INFO.address.formatted}</span>
          </a>

          <a
            href={BUSINESS_INFO.contact.phoneHref}
            className="inline-flex items-center gap-2 font-mono tabular-nums text-[#F5F5F3] transition-colors hover:text-[#B69A6A] whitespace-nowrap shrink-0"
          >
            <Phone className="h-3.5 w-3.5 text-[#B69A6A] shrink-0" aria-hidden="true" />
            <span>{BUSINESS_INFO.contact.phoneDisplay}</span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
