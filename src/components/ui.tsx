'use client';

import Link from 'next/link';
import type { Category, Product } from '@/lib/data';
import { offPct, rs } from '@/lib/data';
import { useStore } from './Providers';
import { useState } from 'react';

const paths = {
  search: 'M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14M20 20l-4-4',
  pin: 'M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 6.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5',
  cart: 'M2 3h3l2.5 12h12L22 7H6M9 18.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3M18 18.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3',
  user: 'M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8M4 21a8 8 0 0 1 16 0',
  heart: 'M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z',
  menu: 'M4 7h16M4 12h16M4 17h16',
  home: 'M3 11l9-8 9 8M5 9v12h14V9',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  tag: 'M3 12V4h8l10 10-8 8zM7.5 6.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 1 0 0-3',
  cash: 'M2 6h20v12H2zM12 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5',
  ret: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5',
  truck: 'M2 6h12v10H2zM14 10h4l3 3v3h-7M4 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M15 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
  chat: 'M21 12a9 9 0 0 1-13.5 7.8L3 21l1.2-4.5A9 9 0 1 1 21 12z',
  download: 'M12 3v12M7 10l5 5 5-5M4 21h16',
  sort: 'M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4',
  filter: 'M4 5h16l-6 7v6l-4 2v-8z',
  share: 'M6 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5M18 3.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5M18 15.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5M8.2 10.8l7.6-3.6M8.2 13.2l7.6 3.6',
  check: 'M5 12l5 5 9-10',
  mic: 'M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v4',
  box: 'M3 7h13v10H3zM16 10h3l2 3v4h-5M7 3v4M12 3v4',
  back: 'M15 5l-7 7 7 7',
};
export type IconName = keyof typeof paths;

export function Icon({ name, size = 22, className = '', stroke = 2, fill = 'none' }: { name: IconName; size?: number; className?: string; stroke?: number; fill?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={paths[name]} />
    </svg>
  );
}

export function Photo({ src, alt = '', className = '' }: { src: string; alt?: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading="lazy" decoding="async" draggable={false} className={`block h-full w-full object-cover select-none ${className}`} />;
}

export function CategoryPhoto({ cat, className = '' }: { cat: Category; className?: string }) {
  return <Photo src={cat.image} className={className} />;
}

export function ProductCard({ p }: { p: Product }) {
  const { t, tr, add } = useStore();
  const [fav, setFav] = useState(false);
  const [added, setAdded] = useState(false);
  const tag = p.tag === 'best' ? t.best : p.tag === 'new' ? t.isNew : '';
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#ECEAF3] bg-white transition-shadow hover:shadow-[0_8px_24px_rgba(29,33,64,0.08)]">
      <div className="relative">
        <Link href={`/product/${p.slug}`} aria-label={tr(p.name)} className="block aspect-square overflow-hidden bg-haze">
          <Photo src={p.image} className="transition-transform duration-300 group-hover:scale-105" />
        </Link>
        <span className="absolute left-2.5 top-2.5 rounded-full bg-sun px-2.5 py-1 text-xs font-black">{offPct(p)}% {t.off}</span>
        {tag && <span className="absolute bottom-2.5 left-2.5 rounded-full bg-navy px-2.5 py-1 text-[11px] font-extrabold text-white">{tag}</span>}
        <button type="button" onClick={() => setFav(!fav)} aria-label="Wishlist" aria-pressed={fav} className="absolute right-1.5 top-1.5 flex h-11 w-11 items-center justify-center">
          <span className="flex h-[34px] w-[34px] items-center justify-center rounded-full bg-white text-pink shadow-[0_2px_6px_rgba(29,33,64,0.12)]">
            <Icon name="heart" size={18} fill={fav ? 'currentColor' : 'none'} />
          </span>
        </button>
      </div>
      <Link href={`/product/${p.slug}`} className="flex flex-1 flex-col gap-1.5 px-3.5 pt-3">
        <span className="line-clamp-2 min-h-[40px] text-[15px] font-bold leading-snug">{tr(p.name)}</span>
        <span className="flex items-center gap-1.5 text-xs text-muted">
          <span className="rounded-md bg-leaf px-1.5 py-px font-extrabold text-white">{p.rating} ★</span>({p.reviews})
        </span>
        <span className="flex flex-wrap items-baseline gap-1.5">
          <b className="text-[19px] font-black">{rs(p.price)}</b>
          <s className="text-[13px] text-muted">{rs(p.mrp)}</s>
        </span>
      </Link>
      <div className="px-3.5 pb-3.5 pt-2.5">
        <button type="button" onClick={() => { add(p.slug); setAdded(true); setTimeout(() => setAdded(false), 1200); }} className={`btn w-full text-sm ${added ? 'bg-leaf text-white' : 'bg-navy text-white hover:bg-[#1f236b]'}`}>
          <Icon name={added ? 'check' : 'cart'} size={18} />
          {added ? '✓' : t.addToCart}
        </button>
      </div>
    </div>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-[13px] text-muted">
      {items.map((it, i) => (
        <span key={i} className="flex gap-2">
          {i > 0 && <span aria-hidden="true">›</span>}
          {it.href ? <Link href={it.href} className="font-extrabold text-navy hover:underline">{it.label}</Link> : <span>{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}
