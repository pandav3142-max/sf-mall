'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { defaultHeroSlides, waLink } from '@/lib/settings';
import { useStore } from './Providers';
import { Photo } from './ui';
import { VideoIcon } from './WhatsApp';

const SLIDE_MS = 6000;
const FALLBACK_IMAGES = ['/images/hero-gear.jpg', '/images/hero-toys.jpg', '/images/hero-gifts.jpg'];

export function HeroCarousel() {
  const { t, settings } = useStore();
  const slides = settings.heroSlides?.length ? settings.heroSlides : defaultHeroSlides;
  const count = Math.min(slides.length, t.slides.length);

  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setVideoFailed(false);
  }, [settings.heroVideoUrl]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const go = useCallback(
    (index: number) => {
      setActive(((index % count) + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (hovered || reducedMotion || count <= 1) return;
    const id = setInterval(() => {
      setActive((i) => (i + 1) % count);
    }, SLIDE_MS);
    return () => clearInterval(id);
  }, [hovered, reducedMotion, count, active]);

  const activeCfg = slides[active] ?? slides[0];
  const isVideoSlide = !!(activeCfg?.useVideo && settings.heroVideoUrl && !videoFailed);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured collections"
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={() => setHovered(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(active - 1);
        if (e.key === 'ArrowRight') go(active + 1);
      }}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) > 45) go(dx < 0 ? active + 1 : active - 1);
      }}
      className="relative w-full overflow-hidden bg-ink select-none"
    >
      <div className="relative min-h-[450px] sm:min-h-[500px] md:min-h-[540px] lg:min-h-[600px]">
        {Array.from({ length: count }).map((_, i) => {
          const cfg = slides[i];
          const copy = t.slides[i];
          const isCurrent = i === active;
          const showVideo = !!(cfg.useVideo && settings.heroVideoUrl && !videoFailed);
          const hasImage = !!cfg.imageUrl;

          return (
            <div
              key={cfg.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isCurrent ? 'z-[1] opacity-100' : 'pointer-events-none z-0 opacity-0'
              }`}
            >
              {/* Media layer */}
              {showVideo ? (
                <video
                  ref={isCurrent ? videoRef : undefined}
                  key={settings.heroVideoUrl}
                  src={settings.heroVideoUrl}
                  poster={settings.heroVideoPoster || cfg.imageUrl || undefined}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-hidden="true"
                  onError={() => setVideoFailed(true)}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : hasImage ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cfg.imageUrl}
                    alt=""
                    draggable={false}
                    className={`absolute inset-0 h-full w-full object-cover object-[78%_center] md:object-center ${
                      cfg.mobileImageUrl ? 'hidden md:block' : 'block'
                    }`}
                  />
                  {cfg.mobileImageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={cfg.mobileImageUrl}
                      alt=""
                      draggable={false}
                      className="absolute inset-0 block h-full w-full object-cover md:hidden"
                    />
                  )}
                </>
              ) : (
                <Photo
                  src={FALLBACK_IMAGES[i % FALLBACK_IMAGES.length]}
                  className="absolute inset-0 object-[78%_center] md:object-center"
                />
              )}

              {/* Directional readability scrim */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#141733]/90 via-[#141733]/45 to-[#141733]/10 md:bg-gradient-to-r md:from-[#141733]/85 md:via-[#141733]/40 md:to-transparent" />

              {/* Foreground content aligned to site container */}
              <div className="wrap relative z-[2] flex h-full flex-col justify-end pb-16 pt-12 md:justify-center md:pb-20 md:pt-14">
                <div className="flex max-w-[600px] flex-col items-start gap-3 md:gap-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-sun px-3.5 py-1.5 text-[13px] font-black tracking-wide text-ink shadow-sm">
                    <span className="h-2 w-2 rounded-full bg-pink" aria-hidden="true" />
                    {copy[0]}
                  </span>

                  <h1 className="font-display text-[32px] font-extrabold leading-[1.06] text-white drop-shadow-sm sm:text-[42px] md:text-[52px] lg:text-[60px]">
                    {copy[1]}
                  </h1>

                  <p className="max-w-[460px] text-[15px] leading-relaxed text-white/90 md:text-lg">
                    {copy[2]}
                  </p>

                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    <Link
                      href={cfg.href}
                      tabIndex={isCurrent ? 0 : -1}
                      className="btn-pink h-[52px] px-7 text-base shadow-[0_10px_24px_rgba(208,39,99,0.4)]"
                    >
                      {copy[3]} <span aria-hidden="true">→</span>
                    </Link>

                    {settings.videoCallEnabled && (
                      <a
                        href={waLink(settings.whatsappNumber, t.waMsgHelp)}
                        target="_blank"
                        rel="noopener noreferrer"
                        tabIndex={isCurrent ? 0 : -1}
                        className="btn h-[52px] border border-white/35 bg-white/15 px-5 text-[15px] text-white backdrop-blur-md hover:bg-white/25"
                      >
                        <VideoIcon size={19} />
                        <span className="hidden sm:inline">{t.heroVideoCallCta}</span>
                        <span className="sm:hidden">{t.seeOnCall}</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Desktop prev/next arrows */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label={t.heroPrev}
              className="absolute left-4 top-1/2 z-[3] hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition hover:bg-black/55 md:flex"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label={t.heroNext}
              className="absolute right-4 top-1/2 z-[3] hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/30 text-white backdrop-blur-md transition hover:bg-black/55 md:flex"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 6l6 6-6 6" />
              </svg>
            </button>
          </>
        )}

        {/* Bottom slide indicator + video play/pause */}
        <div className="wrap pointer-events-none absolute inset-x-0 bottom-4 z-[3] flex items-center justify-between gap-4 md:bottom-6">
          <div className="pointer-events-auto flex items-center gap-2">
            {Array.from({ length: count }).map((_, i) => {
              const isCurrent = i === active;
              return (
                <button
                  key={slides[i].id}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`${t.slides[i][0]} (${i + 1}/${count})`}
                  aria-current={isCurrent ? 'true' : undefined}
                  className="group flex h-8 items-center px-0.5"
                >
                  <span
                    className={`relative block h-2 overflow-hidden rounded-full transition-all duration-300 ${
                      isCurrent ? 'w-12 bg-white/35' : 'w-3 bg-white/40 group-hover:bg-white/70'
                    }`}
                  >
                    {isCurrent && (
                      <span
                        key={`${active}-${hovered ? 'paused' : 'run'}`}
                        className={`block h-full w-full rounded-full bg-sun ${
                          hovered || reducedMotion ? '' : 'hero-progress'
                        }`}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {isVideoSlide && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label={playing ? t.heroPause : t.heroPlay}
              className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-black/35 text-white backdrop-blur-md transition hover:bg-black/55"
            >
              {playing ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M7 5h4v14H7zM13 5h4v14h-4z" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M8 5l11 7-11 7z" />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
