'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { getProduct, offPct, rs, type L } from '@/lib/data';
import { useStore } from './Providers';

type Platform = 'ig' | 'yt';
type ReelTag = 'review' | 'popular';

type SocialReel = {
  id: string;
  platform: Platform;
  url: string;
  embedUrl: string;
  autoplayEmbedUrl?: string;
  videoUrl?: string; // Optional direct .mp4/.webm for native <video autoPlay>
  poster: string;
  views: string;
  tag: ReelTag;
  handle: string;
  productSlug: string;
  title: L;
};

const REELS: SocialReel[] = [
  {
    id: 'IhCyuYl0vUs',
    platform: 'yt',
    url: 'https://www.youtube.com/shorts/IhCyuYl0vUs',
    embedUrl: 'https://www.youtube.com/embed/IhCyuYl0vUs?autoplay=1&rel=0&playsinline=1',
    autoplayEmbedUrl: 'https://www.youtube.com/embed/IhCyuYl0vUs?autoplay=1&mute=1&loop=1&playlist=IhCyuYl0vUs&controls=0&playsinline=1&rel=0&modestbranding=1&enablejsapi=1',
    poster: 'https://i.ytimg.com/vi/IhCyuYl0vUs/hqdefault.jpg',
    views: '2.4K',
    tag: 'popular',
    handle: '@sfmall7357',
    productSlug: 'polka-party-frock',
    title: {
      en: 'Best children’s collection at SF Mall',
      gu: 'SF Mall પર બાળકોનું શ્રેષ્ઠ કલેક્શન',
      hi: 'SF Mall पर बच्चों का बेहतरीन कलेक्शन',
    },
  },
  {
    id: 'jkFX9chh1V8',
    platform: 'yt',
    url: 'https://www.youtube.com/shorts/jkFX9chh1V8',
    embedUrl: 'https://www.youtube.com/embed/jkFX9chh1V8?autoplay=1&rel=0&playsinline=1',
    autoplayEmbedUrl: 'https://www.youtube.com/embed/jkFX9chh1V8?autoplay=1&mute=1&loop=1&playlist=jkFX9chh1V8&controls=0&playsinline=1&rel=0&modestbranding=1&enablejsapi=1',
    poster: 'https://i.ytimg.com/vi/jkFX9chh1V8/hqdefault.jpg',
    views: '1.7K',
    tag: 'review',
    handle: '@sfmall7357',
    productSlug: 'feeding-gift-set',
    title: {
      en: 'Thank you so much all happy customers',
      gu: 'બધા ખુશ ગ્રાહકોનો ખૂબ આભાર',
      hi: 'सभी खुश ग्राहकों का बहुत धन्यवाद',
    },
  },
  {
    id: 'vWM7HVd0e3E',
    platform: 'yt',
    url: 'https://www.youtube.com/shorts/vWM7HVd0e3E',
    embedUrl: 'https://www.youtube.com/embed/vWM7HVd0e3E?autoplay=1&rel=0&playsinline=1',
    autoplayEmbedUrl: 'https://www.youtube.com/embed/vWM7HVd0e3E?autoplay=1&mute=1&loop=1&playlist=vWM7HVd0e3E&controls=0&playsinline=1&rel=0&modestbranding=1&enablejsapi=1',
    poster: 'https://i.ytimg.com/vi/vWM7HVd0e3E/hqdefault.jpg',
    views: '1.5K',
    tag: 'review',
    handle: '@sfmall7357',
    productSlug: 'floral-cotton-frock',
    title: {
      en: 'Morbi customer visit & shopping review',
      gu: 'મોરબીથી ગ્રાહકની મુલાકાત અને રિવ્યૂ',
      hi: 'मोरबी से आए ग्राहक का रिव्यू',
    },
  },
  {
    id: 'uzjl2aya3kU',
    platform: 'yt',
    url: 'https://www.youtube.com/shorts/uzjl2aya3kU',
    embedUrl: 'https://www.youtube.com/embed/uzjl2aya3kU?autoplay=1&rel=0&playsinline=1',
    autoplayEmbedUrl: 'https://www.youtube.com/embed/uzjl2aya3kU?autoplay=1&mute=1&loop=1&playlist=uzjl2aya3kU&controls=0&playsinline=1&rel=0&modestbranding=1&enablejsapi=1',
    poster: 'https://i.ytimg.com/vi/uzjl2aya3kU/hqdefault.jpg',
    views: '6.4K',
    tag: 'popular',
    handle: '@sfmall7357',
    productSlug: 'graphic-tee-boys',
    title: {
      en: 'Surat wholesale kids & family hub',
      gu: 'સુરતનું વિશ્વાસપાત્ર શોપિંગ હબ',
      hi: 'सूरत का भरोसेमंद शॉपिंग हब',
    },
  },
  {
    id: 'm3refW_kIkw',
    platform: 'yt',
    url: 'https://www.youtube.com/shorts/m3refW_kIkw',
    embedUrl: 'https://www.youtube.com/embed/m3refW_kIkw?autoplay=1&rel=0&playsinline=1',
    autoplayEmbedUrl: 'https://www.youtube.com/embed/m3refW_kIkw?autoplay=1&mute=1&loop=1&playlist=m3refW_kIkw&controls=0&playsinline=1&rel=0&modestbranding=1&enablejsapi=1',
    poster: 'https://i.ytimg.com/vi/m3refW_kIkw/hqdefault.jpg',
    views: '326',
    tag: 'review',
    handle: '@sfmall7357',
    productSlug: 'diaper-pants-m-64',
    title: {
      en: 'Ladava Jiyana special shopping review',
      gu: 'લાડવા-જિયાણાની ખાસ ખરીદી રિવ્યૂ',
      hi: 'लाडवा-जियाना स्पेशल खरीदारी रिव्यू',
    },
  },
  {
    id: 'XQ5W2QH_EY8',
    platform: 'yt',
    url: 'https://www.youtube.com/shorts/XQ5W2QH_EY8',
    embedUrl: 'https://www.youtube.com/embed/XQ5W2QH_EY8?autoplay=1&rel=0&playsinline=1',
    autoplayEmbedUrl: 'https://www.youtube.com/embed/XQ5W2QH_EY8?autoplay=1&mute=1&loop=1&playlist=XQ5W2QH_EY8&controls=0&playsinline=1&rel=0&modestbranding=1&enablejsapi=1',
    poster: 'https://i.ytimg.com/vi/XQ5W2QH_EY8/hqdefault.jpg',
    views: '336',
    tag: 'review',
    handle: '@sfmall7357',
    productSlug: 'heart-print-tee',
    title: {
      en: 'Satisfied customer feedback at SF Mall',
      gu: 'SF Mall ના સંતુષ્ટ ગ્રાહકનો પ્રતિસાદ',
      hi: 'SF Mall के संतुष्ट ग्राहक का फ़ीडबैक',
    },
  },
  {
    id: 'DckdWdOs6u5',
    platform: 'ig',
    url: 'https://www.instagram.com/reel/DckdWdOs6u5/',
    embedUrl: 'https://www.instagram.com/reel/DckdWdOs6u5/embed/',
    poster: '/images/categories/gifts.jpg',
    views: '779K',
    tag: 'popular',
    handle: '@s_f_mall_post',
    productSlug: 'wooden-stacking-rings',
    title: {
      en: 'A parent’s love & blessing for little ones',
      gu: 'મારા જીવનની સૌથી સુંદર ભેટ તું છે, બેટા',
      hi: 'बच्चों के लिए माता-पिता का प्यार',
    },
  },
  {
    id: 'DfSVgIaRpw2',
    platform: 'ig',
    url: 'https://www.instagram.com/reel/DfSVgIaRpw2/',
    embedUrl: 'https://www.instagram.com/reel/DfSVgIaRpw2/embed/',
    poster: '/images/categories/clothes.jpg',
    views: '34.4K',
    tag: 'popular',
    handle: '@s_f_mall_post',
    productSlug: 'frilly-summer-dress',
    title: {
      en: 'Newborn Ladava & Jiyana special collection',
      gu: 'નવજાત બાળક માટે લાડવા-જિયાણા કલેક્શન',
      hi: 'नवजात शिशु के लिए लाडवा-जियाना कलेक्शन',
    },
  },
  {
    id: 'DddMz6sMVaM',
    platform: 'ig',
    url: 'https://www.instagram.com/reel/DddMz6sMVaM/',
    embedUrl: 'https://www.instagram.com/reel/DddMz6sMVaM/embed/',
    poster: '/images/hero-gear.jpg',
    views: '24.1K',
    tag: 'review',
    handle: '@s_f_mall_post',
    productSlug: 'half-sleeve-tee-2',
    title: {
      en: 'Customer care & friendly team behind orders',
      gu: 'દરેક ઓર્ડર પાછળ શ્રેષ્ઠ ગ્રાહક સેવા',
      hi: 'हर ऑर्डर के पीछे बेहतरीन कस्टमर केयर',
    },
  },
];

const AUTO_SCROLL_PX_PER_SEC = 38;

function IgIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YtIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8zM10 15V9l5.2 3L10 15z" />
    </svg>
  );
}

function EyeIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function MuteIcon({ muted }: { muted: boolean }) {
  return muted ? (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5L6 9H2v6h4l5 4V5zM22 9l-6 6M16 9l6 6" />
    </svg>
  ) : (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 5L6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" />
    </svg>
  );
}

function ReelCard({
  reel,
  onOpen,
  scrollRoot,
}: {
  reel: SocialReel;
  onOpen: () => void;
  scrollRoot: React.RefObject<HTMLDivElement | null>;
}) {
  const { t, tr } = useStore();
  const [inView, setInView] = useState(false);
  const [muted, setMuted] = useState(true);
  const cardRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const product = getProduct(reel.productSlug);

  // Latch once near viewport so videos never unmount and reload while scrolling
  useEffect(() => {
    if (inView) return;
    const el = cardRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { root: scrollRoot.current, rootMargin: '200px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [inView, scrollRoot]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
    if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ event: 'command', func: nextMuted ? 'mute' : 'unMute', args: [] }),
        '*',
      );
    }
  };

  return (
    <div
      ref={cardRef}
      className="flex w-[184px] shrink-0 flex-col gap-2 sm:w-[200px] lg:w-[214px]"
    >
      {/* 9:16 Auto-playing Video Tile (zankhi.in style) */}
      <div className="group relative aspect-[9/16] overflow-hidden rounded-[16px] bg-ink shadow-[0_6px_20px_rgba(29,33,64,0.14)]">
        {/* Background fallback poster */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={reel.poster}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Auto-playing video without tapping */}
        {reel.videoUrl ? (
          <video
            ref={videoRef}
            src={reel.videoUrl}
            poster={reel.poster}
            autoPlay
            muted={muted}
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : reel.autoplayEmbedUrl && inView ? (
          <iframe
            ref={iframeRef}
            src={reel.autoplayEmbedUrl}
            title={tr(reel.title)}
            tabIndex={-1}
            allow="autoplay; encrypted-media; picture-in-picture"
            className="pointer-events-none absolute -inset-y-6 left-1/2 h-[calc(100%+48px)] w-[115%] -translate-x-1/2 border-0"
          />
        ) : null}

        {/* Subtle gradient scrim for top/bottom badges */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121530]/85 via-transparent to-[#121530]/45" />

        {/* Click target to open full player */}
        <button
          type="button"
          onClick={onOpen}
          aria-label={`${t.reelWatch}: ${tr(reel.title)}`}
          className="absolute inset-0 z-[1] cursor-pointer"
        />

        {/* Top row: view badge + mute button (matching zankhi.in) */}
        <div className="pointer-events-none relative z-[2] flex items-center justify-between gap-1.5 p-2.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[11px] font-extrabold text-white backdrop-blur-sm">
            <EyeIcon />
            {reel.views}
          </span>

          {reel.autoplayEmbedUrl || reel.videoUrl ? (
            <button
              type="button"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute video' : 'Mute video'}
              className="pointer-events-auto flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm transition hover:bg-black/80"
            >
              <MuteIcon muted={muted} />
            </button>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#E1306C] to-[#F77737] px-2 py-0.5 text-[10px] font-black text-white">
              <IgIcon size={11} />
              Reel
            </span>
          )}
        </div>

        {/* Center play badge only on non-autoplaying IG fallback cards */}
        {!reel.autoplayEmbedUrl && !reel.videoUrl && (
          <span className="pointer-events-none absolute left-1/2 top-1/2 z-[2] flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-pink shadow-lg transition-transform duration-200 group-hover:scale-110">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="translate-x-0.5" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        )}

        {/* Bottom tag + title */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex flex-col gap-1 p-2.5">
          <div className="flex items-center gap-1">
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-black ${
                reel.tag === 'review' ? 'bg-leaf text-white' : 'bg-sun text-ink'
              }`}
            >
              {reel.tag === 'review' ? t.reelBadgeReview : t.reelBadgePopular}
            </span>
          </div>
          <b className="line-clamp-2 text-xs font-extrabold leading-snug text-white drop-shadow">
            {tr(reel.title)}
          </b>
        </div>
      </div>

      {/* Shoppable Product Mini-Card underneath video (exact zankhi.in pattern) */}
      {product && (
        <Link
          href={`/product/${product.slug}`}
          className="flex items-center gap-2 rounded-xl border border-[#ECEAF3] bg-white p-2 shadow-sm transition hover:border-pink/50 hover:shadow"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image}
            alt=""
            loading="lazy"
            className="h-11 w-11 shrink-0 rounded-lg bg-haze object-cover"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="truncate text-xs font-extrabold text-ink">{tr(product.name)}</span>
            <div className="flex flex-wrap items-baseline gap-1 text-xs">
              <b className="font-black text-ink">{rs(product.price)}</b>
              <s className="text-[11px] text-muted">{rs(product.mrp)}</s>
            </div>
            <span className="self-start rounded bg-leaf px-1.5 py-px text-[10px] font-black text-white">
              {offPct(product)}% {t.off}
            </span>
          </div>
        </Link>
      )}
    </div>
  );
}

export function ParentReels() {
  const { t, tr } = useStore();
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const active = activeIdx !== null ? REELS[activeIdx] ?? null : null;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    };
  }, []);

  // Continuous right-to-left side scrolling across mobile & desktop
  useEffect(() => {
    if (paused || reducedMotion || activeIdx !== null) return;
    const el = scrollerRef.current;
    if (!el) return;

    let rafId = 0;
    let lastTs = performance.now();
    let acc = 0;

    const tick = (now: number) => {
      const dt = Math.min(now - lastTs, 100);
      lastTs = now;
      acc += (dt / 1000) * AUTO_SCROLL_PX_PER_SEC;
      const step = Math.trunc(acc);
      if (step >= 1) {
        acc -= step;
        const maxScroll = el.scrollWidth - el.clientWidth;
        if (maxScroll > 0) {
          if (el.scrollLeft >= maxScroll - 1) {
            el.scrollLeft = 0;
          } else {
            el.scrollLeft += step;
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [paused, reducedMotion, activeIdx]);

  useEffect(() => {
    if (!active) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowLeft') setActiveIdx((i) => (i === null ? null : (i - 1 + REELS.length) % REELS.length));
      if (e.key === 'ArrowRight') setActiveIdx((i) => (i === null ? null : (i + 1) % REELS.length));
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [active]);

  const pauseTemporarily = (ms = 2500) => {
    setPaused(true);
    if (resumeTimerRef.current) clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => setPaused(false), ms);
  };

  const nudge = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    pauseTemporarily(3000);
    el.scrollBy({ left: dir * 240, behavior: 'smooth' });
  };

  return (
    <div className="mt-8 flex flex-col gap-5">
      {/* Centered Follow Us heading (inspired by zankhi.in) */}
      <div className="flex flex-col items-center gap-1 text-center">
        <h3 className="font-display text-[24px] font-extrabold leading-tight md:text-[30px]">
          {t.reelsTitle} <span className="text-pink">{t.reelsBrand}</span>
        </h3>
        <p className="text-sm text-muted">{t.reelsSub}</p>
      </div>

      {/* Auto-playing right-to-left reel rail with floating arrows */}
      <div className="relative">
        <button
          type="button"
          onClick={() => nudge(-1)}
          aria-label={t.heroPrev}
          className="absolute left-1 top-[36%] z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white/95 text-xl font-black text-ink shadow-md backdrop-blur transition hover:scale-105 md:left-2 md:h-11 md:w-11"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => nudge(1)}
          aria-label={t.heroNext}
          className="absolute right-1 top-[36%] z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white/95 text-xl font-black text-ink shadow-md backdrop-blur transition hover:scale-105 md:right-2 md:h-11 md:w-11"
        >
          ›
        </button>

        <div
          ref={scrollerRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => pauseTemporarily(2500)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mx-0 md:gap-4 md:px-0 [&::-webkit-scrollbar]:hidden"
        >
          {REELS.map((reel, idx) => (
            <ReelCard
              key={reel.id}
              reel={reel}
              scrollRoot={scrollerRef}
              onOpen={() => setActiveIdx(idx)}
            />
          ))}
        </div>
      </div>

      {/* Follow Us social icon strip (matching zankhi.in's bottom social row) */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
        <a
          href="https://www.instagram.com/s_f_mall_post/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-w-[168px] items-center gap-3 rounded-2xl border border-[#ECEAF3] bg-white px-4 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-pink/40 hover:shadow-md"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white">
            <IgIcon size={20} />
          </span>
          <span className="flex flex-col leading-tight">
            <b className="text-sm font-extrabold text-ink">Instagram</b>
            <span className="text-xs font-bold text-muted">{t.reelFollowIg}</span>
          </span>
        </a>

        <a
          href="https://www.youtube.com/@sfmall7357/shorts"
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-w-[168px] items-center gap-3 rounded-2xl border border-[#ECEAF3] bg-white px-4 py-3 shadow-sm transition hover:-translate-y-0.5 hover:border-[#FF0000]/40 hover:shadow-md"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF0000] text-white">
            <YtIcon size={20} />
          </span>
          <span className="flex flex-col leading-tight">
            <b className="text-sm font-extrabold text-ink">YouTube</b>
            <span className="text-xs font-bold text-muted">{t.reelFollowYt}</span>
          </span>
        </a>
      </div>

      {/* Full vertical player modal (unmuted on tap) */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={tr(active.title)}
          onClick={() => setActiveIdx(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-[min(94vw,400px)] flex-col overflow-hidden rounded-[26px] bg-ink text-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-black ${
                    active.platform === 'ig'
                      ? 'bg-gradient-to-r from-[#E1306C] to-[#F77737]'
                      : 'bg-[#FF0000]'
                  }`}
                >
                  {active.platform === 'ig' ? <IgIcon size={12} /> : <YtIcon size={12} />}
                  {active.handle}
                </span>
                <span className="truncate text-xs font-bold text-white/75">{active.views} views</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIdx(null)}
                aria-label={t.reelClose}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-lg font-black text-white hover:bg-white/20"
              >
                ×
              </button>
            </div>

            <div className="relative h-[min(68vh,540px)] w-full bg-black">
              <iframe
                key={active.id}
                src={active.embedUrl}
                title={tr(active.title)}
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <div className="flex items-center justify-between gap-2 border-t border-white/10 px-3.5 py-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i === null ? 0 : (i - 1 + REELS.length) % REELS.length))}
                  aria-label={t.heroPrev}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i === null ? 0 : (i + 1) % REELS.length))}
                  aria-label={t.heroNext}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                  ›
                </button>
              </div>
              <a
                href={active.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn h-10 rounded-full bg-pink px-4 text-xs text-white hover:bg-pink-dark"
              >
                {active.platform === 'ig' ? t.reelOpenIg : t.reelOpenYt} ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
