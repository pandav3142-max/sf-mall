'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { categories, dealSlugs, fashionSlugs, bySlugs, type ArtKind } from '@/lib/data';
import { useStore } from '@/components/Providers';
import { Art, ProductCard } from '@/components/ui';

const slideStyle: { arts: [ArtKind, ArtKind, ArtKind]; bg: string; href: string }[] = [
  { arts: ['stroller', 'teddy', 'crib'], bg: 'linear-gradient(135deg,#FFE6EF,#FFC6DB)', href: '/category/gear' },
  { arts: ['bottle', 'sipper', 'duck'], bg: 'linear-gradient(135deg,#E3F0FF,#C4DDFF)', href: '/category/feeding' },
  { arts: ['blocks', 'rings', 'car'], bg: 'linear-gradient(135deg,#FFF3CC,#FFE08A)', href: '/category/toys' },
];
const ageArt: ArtKind[] = ['bottle', 'rings', 'blocks', 'car', 'trike', 'book'];
const ageBg = ['#FFE6EF', '#EEE8FF', '#FFE9DC', '#DFF6E7', '#E3F0FF', '#DDF7F3'];
const budgets: [string, ArtKind, string][] = [
  ['₹199', 'teddy', 'linear-gradient(150deg,#FFF3CC,#FFE39A)'],
  ['₹299', 'duck', 'linear-gradient(150deg,#FFE6EF,#FFC9DC)'],
  ['₹599', 'car', 'linear-gradient(150deg,#E3F0FF,#C9E0FF)'],
  ['₹999', 'trike', 'linear-gradient(150deg,#DDF7F3,#B9EDE5)'],
];

function useCountdown(start: number) {
  const [s, setS] = useState(start);
  useEffect(() => {
    const id = setInterval(() => setS((x) => (x > 0 ? x - 1 : start)), 1000);
    return () => clearInterval(id);
  }, [start]);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(Math.floor(s / 3600))} : ${pad(Math.floor((s % 3600) / 60))} : ${pad(s % 60)}`;
}

export default function HomePage() {
  const { t, tr, settings } = useStore();
  const [slide, setSlide] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);
  const [playing, setPlaying] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const showVideo = !!settings.heroVideoUrl && !videoFailed;
  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) { v.play(); setPlaying(true); } else { v.pause(); setPlaying(false); }
  };
  useEffect(() => setVideoFailed(false), [settings.heroVideoUrl]);
  const timer = useCountdown(5 * 3600 + 42 * 60 + 19);
  const st = t.slides[slide];
  const sv = slideStyle[slide];

  useEffect(() => {
    const id = setInterval(() => setSlide((i) => (i + 1) % 3), 6000);
    return () => clearInterval(id);
  }, []);

  const deals = bySlugs(dealSlugs);
  const fashion = bySlugs(fashionSlugs);

  return (
    <div className="wrap flex flex-col gap-8 pb-10 pt-4 md:gap-12 md:pb-14 md:pt-6">
      {/* Hero + promos */}
      <section className="flex flex-col gap-4 lg:flex-row">
        {showVideo ? (
          <div className="relative flex min-h-[320px] flex-col justify-end overflow-hidden rounded-[28px] bg-[#FFE6EF] md:min-h-[380px] lg:min-h-[440px] lg:flex-[2.4]">
            <video ref={videoRef} key={settings.heroVideoUrl} src={settings.heroVideoUrl} poster={settings.heroVideoPoster || undefined}
              autoPlay muted loop playsInline preload="metadata" aria-hidden="true" onError={() => setVideoFailed(true)}
              className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="relative z-[1] flex flex-col items-start gap-3 p-5 pb-6 md:p-10">
              <span className="rounded-full bg-white px-3 py-1.5 text-[13px] font-black text-pink">{t.slides[0][0]}</span>
              <h1 className="max-w-[640px] font-display text-[30px] font-extrabold leading-[1.08] text-white drop-shadow md:text-[42px] lg:text-[56px]">{t.slides[0][1]}</h1>
              <p className="max-w-[460px] text-base leading-normal text-white/90">{t.slides[0][2]}</p>
              <Link href="/category/gear" className="btn-pink mt-1 h-[52px] px-6 text-base">{t.slides[0][3]} <span aria-hidden="true">→</span></Link>
            </div>
            <button type="button" onClick={togglePlay} aria-label={playing ? 'Pause video' : 'Play video'}
              className="absolute right-3 top-3 z-[1] flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur hover:bg-black/60">
              {playing ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg>
              )}
            </button>
          </div>
        ) : (
        <div className="relative flex min-h-0 flex-col gap-2 overflow-hidden rounded-[28px] px-5 pb-11 pt-6 sm:flex-row sm:items-center md:min-h-[320px] md:px-10 md:pt-9 lg:min-h-[440px] lg:flex-[2.4]" style={{ background: sv.bg }}>
          <div className="z-[1] flex flex-1 flex-col items-start gap-3">
            <span className="rounded-full bg-white px-3 py-1.5 text-[13px] font-black text-pink">{st[0]}</span>
            <h1 className="font-display text-[30px] font-extrabold leading-[1.08] md:text-[42px] lg:text-[56px]">{st[1]}</h1>
            <p className="max-w-[420px] text-base leading-normal text-[#3D4263]">{st[2]}</p>
            <Link href={sv.href} className="btn-pink mt-1 h-[52px] px-6 text-base shadow-[0_6px_16px_rgba(208,39,99,0.3)]">{st[3]} <span aria-hidden="true">→</span></Link>
          </div>
          <div className="relative h-[220px] shrink-0 sm:h-[240px] sm:flex-1 lg:h-[340px]">
            <div className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/65 lg:h-[310px] lg:w-[310px]" />
            <div className="absolute left-1/2 top-1 w-[210px] -translate-x-1/2 lg:top-2.5 lg:w-[290px]"><Art kind={sv.arts[0]} /></div>
            <div className="absolute bottom-0 left-0 w-24 lg:w-[130px]"><Art kind={sv.arts[1]} /></div>
            <div className="absolute bottom-1.5 right-0 w-[90px] lg:w-[120px]"><Art kind={sv.arts[2]} /></div>
          </div>
          <div className="absolute inset-x-0 bottom-2.5 flex justify-center gap-1">
            {[0, 1, 2].map((i) => (
              <button key={i} type="button" onClick={() => setSlide(i)} aria-label={`Slide ${i + 1}`} className="flex h-7 w-11 items-center justify-center">
                <span className={`block h-2 rounded-full transition-all ${i === slide ? 'w-7 bg-pink' : 'w-2 bg-ink/25'}`} />
              </button>
            ))}
          </div>
        </div>
        )}
        <div className="flex gap-4 lg:flex-1 lg:flex-col">
          {[
            { title: t.promo1, sub: t.promo1Sub, art: 'diaper' as ArtKind, bg: 'linear-gradient(150deg,#DDF7F3,#B9EDE5)', color: '#0F6B5C', href: '/category/diapering' },
            { title: t.promo2, sub: t.promo2Sub, art: 'gift' as ArtKind, bg: 'linear-gradient(150deg,#EEE8FF,#DCD0FF)', color: '#4B3BB5', href: '/category/gifts' },
          ].map((pr) => (
            <Link key={pr.href} href={pr.href} className="relative flex min-h-[152px] min-w-0 flex-1 flex-col justify-between overflow-hidden rounded-3xl p-[18px] lg:p-6" style={{ background: pr.bg }}>
              <b className="z-[1] max-w-[62%] font-display text-[19px] font-extrabold leading-[1.1] sm:text-[22px] lg:text-[28px]">{pr.title}</b>
              <span className="z-[1] text-sm font-extrabold" style={{ color: pr.color }}>{pr.sub} →</span>
              <div className="absolute -right-2 top-2 w-16 sm:w-24 lg:w-36"><Art kind={pr.art} /></div>
            </Link>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="mb-3.5 flex items-baseline justify-between">
          <h2 className="h2">{t.shopByCat}</h2>
          <Link href="/category/feeding" className="text-sm font-black text-navy">{t.seeAll} →</Link>
        </div>
        <div className="scroll-row md:grid md:grid-cols-5 md:gap-4 lg:grid-cols-10">
          {categories.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className="flex shrink-0 basis-[88px] flex-col items-center gap-2 md:basis-auto">
              <span className="flex aspect-square w-full items-center justify-center rounded-3xl shadow-[inset_0_-6px_0_rgba(29,33,64,0.05)] transition-transform hover:-translate-y-0.5" style={{ background: `linear-gradient(160deg,${c.tint[0]},${c.tint[1]})` }}>
                <Art kind={c.art} className="w-[78%]" />
              </span>
              <b className="text-center text-sm leading-tight">{tr(c.name)}</b>
            </Link>
          ))}
        </div>
      </section>

      {/* Age */}
      <section>
        <h2 className="h2 mb-3.5">{t.shopByAge}</h2>
        <div className="scroll-row md:grid md:grid-cols-3 md:gap-3.5 lg:grid-cols-6">
          {['0–6', '6–12', '1–2', '2–4', '4–6', '6+'].map((num, i) => (
            <Link key={num} href="/category/toys" className="relative flex min-h-[132px] shrink-0 basis-[150px] overflow-hidden rounded-[22px] p-4 md:basis-auto" style={{ background: ageBg[i] }}>
              <span className="z-[1] flex flex-col gap-0.5">
                <b className="font-display text-[32px] font-extrabold leading-none">{num}</b>
                <span className="text-[13px] font-extrabold">{t.ageUnits[i]}</span>
                <span className="mt-1.5 self-start rounded-full bg-white/80 px-2 py-0.5 text-xs font-extrabold">{t.ageLabels[i]}</span>
              </span>
              <span className="absolute -bottom-1.5 -right-1.5 w-[74px]"><Art kind={ageArt[i]} /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* Deals */}
      <section className="rounded-[28px] bg-[#FFF4F8] px-3 py-5 md:px-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="h2">{t.deals}</h2>
            <span className="rounded-full bg-pink px-3 py-1.5 text-[13px] font-black tabular-nums text-white">{t.endsIn} {timer}</span>
          </div>
          <Link href="/category/toys" className="text-sm font-black text-navy">{t.seeAll} →</Link>
        </div>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 lg:grid-cols-5">
          {deals.map((p, i) => (
            <div key={p.slug} className={i >= 6 ? 'hidden lg:block' : i >= 4 ? 'hidden md:block' : ''}>
              <ProductCard p={p} />
            </div>
          ))}
        </div>
      </section>

      {/* Budget */}
      <section>
        <h2 className="h2 mb-3.5">{t.budget}</h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {budgets.map(([price, art, bg]) => (
            <Link key={price} href="/category/toys" className="relative flex min-h-[110px] overflow-hidden rounded-[22px] p-4 md:min-h-[130px]" style={{ background: bg }}>
              <span className="z-[1] flex flex-col">
                <span className="text-xs font-black tracking-wide">{t.under}</span>
                <b className="font-display text-[34px] font-extrabold leading-none">{price}</b>
              </span>
              <span className="absolute -bottom-1 -right-1 w-[84px]"><Art kind={art} /></span>
            </Link>
          ))}
        </div>
      </section>

      {/* Offer banners */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="flex items-center gap-4 rounded-3xl bg-navy p-[22px] text-white">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sun text-[15px] font-black text-ink">UPI</span>
          <span className="flex flex-col gap-1"><b className="font-display text-[22px] font-extrabold leading-tight">{t.upiBanner}</b><span className="text-sm text-[#D3D6F5]">{t.upiBannerSub}</span></span>
        </div>
        <div className="flex items-center gap-4 rounded-3xl bg-pink-soft p-[22px]">
          <span className="shrink-0 rounded-[14px] border-2 border-dashed border-pink px-3 py-2.5 text-[15px] font-black text-pink">FIRST10</span>
          <span className="flex flex-col gap-1"><b className="font-display text-[22px] font-extrabold leading-tight">{t.firstBanner}</b><span className="text-sm text-[#4A4F6A]">{t.firstBannerSub}</span></span>
        </div>
      </section>

      {/* Fashion */}
      <section>
        <div className="mb-3.5 flex items-baseline justify-between">
          <h2 className="h2">{t.fashion}</h2>
          <Link href="/category/clothes" className="text-sm font-black text-navy">{t.seeAll} →</Link>
        </div>
        <div className="scroll-row gap-3.5">
          {fashion.map((p) => <div key={p.slug} className="shrink-0 basis-[200px] md:basis-[230px]"><ProductCard p={p} /></div>)}
        </div>
      </section>

      {/* Reviews */}
      <section>
        <h2 className="h2 mb-3.5">{t.parents}</h2>
        <div className="grid gap-3.5 md:grid-cols-3">
          {t.reviews.map((text, i) => (
            <figure key={i} className="flex flex-col gap-2.5 rounded-[22px] bg-haze p-5">
              <span className="text-lg tracking-widest text-[#E8A400]" aria-label="5 stars">★★★★★</span>
              <blockquote className="text-[15px] leading-relaxed text-[#2F3455]">{text}</blockquote>
              <figcaption className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full font-black" style={{ background: ['#FFE39A', '#FFC9DC', '#C9E0FF'][i] }}>{['S', 'K', 'R'][i]}</span>
                <span className="flex flex-col"><b className="text-sm">[Customer name]</b><span className="text-xs text-muted">{['Surat', 'Kherva, Mehsana', 'Rajkot'][i]}</span></span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </div>
  );
}
