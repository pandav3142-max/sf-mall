'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { categories, dealSlugs, fashionSlugs, bySlugs } from '@/lib/data';
import { useStore } from '@/components/Providers';
import { HeroCarousel } from '@/components/HeroCarousel';
import { ParentReels } from '@/components/ParentReels';
import { CategoryPhoto, Photo, ProductCard } from '@/components/ui';

const ageImages = [
  '/images/products/bottle.jpg',
  '/images/products/rings.jpg',
  '/images/products/blocks.jpg',
  '/images/products/car.jpg',
  '/images/products/trike.jpg',
  '/images/products/book.jpg',
];
const ageBg = ['#FFE6EF', '#EEE8FF', '#FFE9DC', '#DFF6E7', '#E3F0FF', '#DDF7F3'];
const budgets: [string, string, string][] = [
  ['₹199', '/images/products/teddy.jpg', 'linear-gradient(150deg,#FFF3CC,#FFE39A)'],
  ['₹299', '/images/products/duck.jpg', 'linear-gradient(150deg,#FFE6EF,#FFC9DC)'],
  ['₹599', '/images/products/car.jpg', 'linear-gradient(150deg,#E3F0FF,#C9E0FF)'],
  ['₹999', '/images/products/trike.jpg', 'linear-gradient(150deg,#DDF7F3,#B9EDE5)'],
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
  const { t, tr } = useStore();
  const timer = useCountdown(5 * 3600 + 42 * 60 + 19);

  const deals = bySlugs(dealSlugs);
  const fashion = bySlugs(fashionSlugs);

  return (
    <>
      <HeroCarousel />

      <div className="wrap flex flex-col gap-8 pb-10 pt-5 md:gap-12 md:pb-14 md:pt-8">
        {/* Promo strip */}
        <section className="grid gap-4 md:grid-cols-2">
          {[
            { title: t.promo1, sub: t.promo1Sub, img: '/images/categories/diapering.jpg', bg: 'linear-gradient(150deg,#DDF7F3,#B9EDE5)', color: '#0F6B5C', href: '/category/diapering' },
            { title: t.promo2, sub: t.promo2Sub, img: '/images/categories/gifts.jpg', bg: 'linear-gradient(150deg,#EEE8FF,#DCD0FF)', color: '#4B3BB5', href: '/category/gifts' },
          ].map((pr) => (
            <Link key={pr.href} href={pr.href} className="group relative flex min-h-[140px] min-w-0 items-center justify-between gap-4 overflow-hidden rounded-3xl p-5 transition-transform hover:-translate-y-0.5 md:min-h-[156px] md:p-7" style={{ background: pr.bg }}>
              <div className="z-[1] flex max-w-[66%] flex-col gap-2">
                <b className="font-display text-[22px] font-extrabold leading-[1.1] md:text-[28px]">{pr.title}</b>
                <span className="text-sm font-extrabold" style={{ color: pr.color }}>{pr.sub} →</span>
              </div>
              <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border-2 border-white/85 shadow-md transition-transform duration-300 group-hover:scale-105 sm:h-28 sm:w-28 md:h-32 md:w-32"><Photo src={pr.img} /></div>
            </Link>
          ))}
        </section>

      {/* Categories */}
      <section>
        <div className="mb-3.5 flex items-baseline justify-between">
          <h2 className="h2">{t.shopByCat}</h2>
          <Link href="/category/feeding" className="text-sm font-black text-navy">{t.seeAll} →</Link>
        </div>
        <div className="scroll-row md:grid md:grid-cols-5 md:gap-4 lg:grid-cols-10">
          {categories.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className="group flex shrink-0 basis-[96px] flex-col items-center gap-2 md:basis-auto">
              <span className="aspect-square w-full overflow-hidden rounded-3xl border border-[#ECEAF3] bg-haze shadow-[0_4px_12px_rgba(29,33,64,0.06)] transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-[0_10px_24px_rgba(29,33,64,0.12)]">
                <CategoryPhoto cat={c} className="transition-transform duration-300 group-hover:scale-105" />
              </span>
              <b className="text-center text-sm leading-tight transition-colors group-hover:text-pink">{tr(c.name)}</b>
            </Link>
          ))}
        </div>
      </section>

      {/* Age */}
      <section>
        <h2 className="h2 mb-3.5">{t.shopByAge}</h2>
        <div className="scroll-row md:grid md:grid-cols-3 md:gap-3.5 lg:grid-cols-6">
          {['0–6', '6–12', '1–2', '2–4', '4–6', '6+'].map((num, i) => (
            <Link key={num} href="/category/toys" className="group relative flex min-h-[132px] shrink-0 basis-[156px] overflow-hidden rounded-[22px] p-4 md:basis-auto" style={{ background: ageBg[i] }}>
              <span className="z-[1] flex flex-col gap-0.5">
                <b className="font-display text-[32px] font-extrabold leading-none">{num}</b>
                <span className="text-[13px] font-extrabold">{t.ageUnits[i]}</span>
                <span className="mt-1.5 self-start rounded-full bg-white/85 px-2 py-0.5 text-xs font-extrabold">{t.ageLabels[i]}</span>
              </span>
              <span className="absolute -bottom-2 -right-2 h-[78px] w-[78px] overflow-hidden rounded-2xl border-2 border-white/85 shadow-sm transition-transform duration-300 group-hover:scale-105"><Photo src={ageImages[i]} /></span>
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
          {budgets.map(([price, img, bg]) => (
            <Link key={price} href="/category/toys" className="group relative flex min-h-[116px] overflow-hidden rounded-[22px] p-4 md:min-h-[134px]" style={{ background: bg }}>
              <span className="z-[1] flex flex-col">
                <span className="text-xs font-black tracking-wide">{t.under}</span>
                <b className="font-display text-[34px] font-extrabold leading-none">{price}</b>
              </span>
              <span className="absolute -bottom-1.5 -right-1.5 h-[84px] w-[84px] overflow-hidden rounded-2xl border-2 border-white/85 shadow-sm transition-transform duration-300 group-hover:scale-105 md:h-[96px] md:w-[96px]"><Photo src={img} /></span>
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
        <ParentReels />
      </section>
      </div>
    </>
  );
}
