'use client';

import Link from 'next/link';
import { useState } from 'react';
import { notFound, useParams, useRouter } from 'next/navigation';
import { getCategory, getProduct, offPct, products, rs, type ArtKind } from '@/lib/data';
import { useStore } from '@/components/Providers';
import { Art, Breadcrumb, Icon, ProductCard, type IconName } from '@/components/ui';
import { VideoCallCard } from '@/components/WhatsApp';

const colours = [['#E3F0FF', '#C4DDFF', '#5B7CF5'], ['#FFE6EF', '#FFC6DB', '#E8457E'], ['#DFF6E7', '#BDEBCD', '#2FA866']];

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const p = getProduct(slug);
  const router = useRouter();
  const { t, tr, add } = useStore();
  const [size, setSize] = useState(1);
  const [col, setCol] = useState(0);
  const [photo, setPhoto] = useState(0);
  const [qty, setQty] = useState(1);
  const [open, setOpen] = useState(0);
  const [fav, setFav] = useState(false);
  const [pin, setPin] = useState('382721');
  const [checked, setChecked] = useState(true);

  if (!p) notFound();
  const cat = getCategory(p.category);
  const sizes: [string, number, number][] = [['S', Math.round(p.price * 0.86), Math.round(p.mrp * 0.86)], ['M', p.price, p.mrp], ['L', Math.round(p.price * 1.29), Math.round(p.mrp * 1.3)]];
  const sizeLabels = p.category === 'feeding' ? ['125 ml', '250 ml', '330 ml'] : p.category === 'clothes' ? ['0–1 y', '1–2 y', '2–3 y'] : ['Small', 'Standard', 'Large'];
  const [, price, mrp] = sizes[size];
  const photos: ArtKind[] = [p.art, p.art, 'gift', 'teddy'];
  const ok = checked && /^\d{6}$/.test(pin) && !pin.startsWith('7');
  const similar = products.filter((x) => x.slug !== p.slug && (x.category === p.category || x.tag)).slice(0, 6);
  const trustIcons: IconName[] = ['ret', 'shield', 'lock'];
  const addThis = () => add(p.slug, qty, sizeLabels[size]);

  return (
    <div className="wrap flex flex-col gap-6 pb-28 pt-3 md:gap-10 md:pb-14 md:pt-5">
      <Breadcrumb items={[{ label: t.home, href: '/' }, ...(cat ? [{ label: tr(cat.name), href: `/category/${cat.slug}` }] : []), { label: tr(p.name) }]} />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
        {/* Gallery */}
        <div className="flex min-w-0 flex-col gap-3 lg:sticky lg:top-[190px]">
          <div className="relative flex aspect-square max-h-[600px] items-center justify-center rounded-[28px]" style={{ background: `radial-gradient(circle at 50% 40%,#fff 0%,${colours[col][0]} 55%,${colours[col][1]} 100%)` }}>
            <Art kind={photos[photo]} className="w-[70%] max-w-[420px]" />
            <span className="absolute left-4 top-4 rounded-full bg-sun px-3 py-1.5 text-sm font-black">{offPct(p)}% {t.off}</span>
            {p.tag && <span className="absolute bottom-4 left-4 rounded-full bg-navy px-2.5 py-1 text-xs font-extrabold text-white">{p.tag === 'best' ? t.best : t.isNew}</span>}
            <div className="absolute right-2.5 top-2.5 flex flex-col gap-1.5">
              <button type="button" onClick={() => setFav(!fav)} aria-label="Wishlist" aria-pressed={fav} className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white text-pink shadow-[0_2px_8px_rgba(29,33,64,0.12)]"><Icon name="heart" fill={fav ? 'currentColor' : 'none'} /></button>
              <button type="button" aria-label="Share" className="flex h-[46px] w-[46px] items-center justify-center rounded-full bg-white shadow-[0_2px_8px_rgba(29,33,64,0.12)]"><Icon name="share" size={20} /></button>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2.5">
            {photos.map((a, i) => (
              <button key={i} type="button" onClick={() => setPhoto(i)} aria-label={`Photo ${i + 1}`} aria-pressed={i === photo}
                className={`flex aspect-square items-center justify-center rounded-[18px] border-[3px] ${i === photo ? 'border-navy' : 'border-transparent'}`} style={{ background: colours[col][0] }}>
                <Art kind={a} className="w-[70%]" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col gap-4">
          <span className="self-start rounded-full bg-lilac px-2.5 py-1 text-xs font-black text-navy">[BRAND]</span>
          <h1 className="text-[22px] font-black leading-tight md:text-[30px]">{tr(p.name)}</h1>
          <div className="flex flex-wrap items-center gap-2.5 text-sm">
            <span className="rounded-lg bg-leaf px-2 py-0.5 font-black text-white">{p.rating} ★</span>
            <a href="#reviews" className="font-extrabold text-navy underline">{t.ratings}</a>
          </div>

          <div className="flex flex-col gap-1 rounded-[20px] bg-haze p-4">
            <div className="flex flex-wrap items-baseline gap-2.5">
              <b className="text-4xl font-black">{rs(price)}</b>
              <s className="text-[17px] text-muted">{rs(mrp)}</s>
              <span className="text-[17px] font-black text-leaf">{offPct(p)}% {t.off}</span>
            </div>
            <span className="text-[13px] text-muted">{t.inclTax}</span>
            <span className="mt-1.5 flex items-center gap-2 text-sm font-extrabold text-navy"><span className="rounded-md bg-sun px-2 py-0.5 font-black text-ink">UPI</span>{t.upiPrice} {rs(price * 0.95)}</span>
          </div>

          <div className="flex flex-col gap-2.5">
            <b className="text-[15px]">{t.size}</b>
            <div className="flex flex-wrap gap-2.5">
              {sizes.map(([, pr], i) => (
                <button key={i} type="button" onClick={() => setSize(i)} aria-pressed={i === size}
                  className={`flex h-[60px] min-w-[96px] flex-col items-center justify-center gap-0.5 rounded-[14px] px-4 text-[15px] ${i === size ? 'border-[2.5px] border-pink bg-pink-soft' : 'border-2 border-line bg-white'}`}>
                  <b>{sizeLabels[i]}</b><span className="text-xs font-bold">{rs(pr)}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            <b className="text-[15px]">{t.colour}: <span className="font-bold">{t.colours[col]}</span></b>
            <div className="flex gap-2.5">
              {colours.map((c, i) => (
                <button key={i} type="button" onClick={() => setCol(i)} aria-label={t.colours[i]} aria-pressed={i === col}
                  className={`flex h-12 w-12 items-center justify-center rounded-full bg-white ${i === col ? 'border-[3px] border-ink' : 'border-2 border-line'}`}>
                  <span className="h-8 w-8 rounded-full" style={{ background: c[2] }} />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-[20px] border-2 border-line p-4">
            <b className="flex items-center gap-2 text-base"><Icon name="truck" className="text-pink" />{t.checkDelivery}</b>
            <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); setChecked(true); }}>
              <input type="text" inputMode="numeric" maxLength={6} value={pin} aria-label={t.pinPlaceholder} placeholder={t.pinPlaceholder}
                onChange={(e) => { setPin(e.target.value.replace(/\D/g, '').slice(0, 6)); setChecked(false); }}
                className="h-[50px] min-w-0 flex-1 rounded-[14px] border-[1.5px] border-line px-4 text-lg font-extrabold tracking-widest" />
              <button type="submit" className="btn-navy h-[50px] px-5 text-[15px]">{t.check}</button>
            </form>
            {checked && ok && (
              <div className="grid gap-2 sm:grid-cols-3">
                {[[t.okDate, t.okDateSub], [t.okCod, t.okCodSub], [t.okFree, t.okFreeSub]].map(([a, b]) => (
                  <span key={a} className="flex flex-col gap-0.5 rounded-[14px] bg-leaf-soft px-3 py-2.5 text-[13px]"><b className="text-leaf-dark">✓ {a}</b><span className="text-[#2F5A3E]">{b}</span></span>
                ))}
              </div>
            )}
            {checked && !ok && <div className="rounded-[14px] bg-pink-soft px-3.5 py-3 text-sm font-extrabold text-pink-dark">{t.pinBad}</div>}
          </div>

          <VideoCallCard message={t.waMsgProduct(tr(p.name))} />

          <div className="hidden items-center gap-3 md:flex">
            <div className="flex h-14 items-center rounded-[14px] border-2 border-line">
              <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease" className="h-[52px] w-12 text-[22px] font-black">−</button>
              <b className="min-w-7 text-center text-[17px]">{qty}</b>
              <button type="button" onClick={() => setQty(Math.min(9, qty + 1))} aria-label="Increase" className="h-[52px] w-12 text-[22px] font-black">+</button>
            </div>
            <button type="button" onClick={addThis} className="btn-navy h-14 flex-1 text-base">{t.addToCart}</button>
            <button type="button" onClick={() => { addThis(); router.push('/cart'); }} className="btn-pink h-14 flex-1 text-base">{t.buyNow}</button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {t.pTrust.map((label, i) => (
              <span key={label} className="flex flex-col items-center gap-1.5 rounded-2xl bg-haze px-1.5 py-3 text-center text-xs font-extrabold leading-tight"><Icon name={trustIcons[i]} size={24} className="text-navy" />{label}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Details + reviews */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-start">
        <section className="flex min-w-0 flex-col gap-2.5">
          {t.accordion.map(([title, lines], i) => (
            <div key={title} className="overflow-hidden rounded-[18px] bg-haze">
              <button type="button" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="flex min-h-14 w-full items-center justify-between px-[18px] text-left text-base font-black">
                {title}<span aria-hidden="true" className="text-[22px]">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && (
                <ul className="flex list-disc flex-col gap-1.5 pb-[18px] pl-[38px] pr-[18px] text-[15px] leading-normal text-[#2F3455]">
                  {lines.map((l) => <li key={l}>{l}</li>)}
                </ul>
              )}
            </div>
          ))}
        </section>

        <section id="reviews" className="flex scroll-mt-48 flex-col gap-3.5">
          <h2 className="h2">{t.ratingsTitle}</h2>
          <div className="flex flex-wrap items-center gap-5 rounded-[20px] bg-[#FFF4F8] p-[18px]">
            <div className="flex min-w-24 flex-col items-center gap-0.5">
              <b className="font-display text-5xl font-extrabold leading-none">{p.rating}</b>
              <span className="tracking-widest text-[#E8A400]" aria-label={`${p.rating} out of 5`}>★★★★★</span>
              <span className="text-xs text-muted">{t.ratingsShort}</span>
            </div>
            <div className="flex min-w-[200px] flex-1 flex-col gap-1.5">
              {[[5, 72], [4, 18], [3, 6], [2, 2], [1, 2]].map(([s, pct]) => (
                <div key={s} className="flex items-center gap-2 text-[13px] font-extrabold">
                  <span className="w-6">{s}★</span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#F3D9E3]"><span className="block h-full rounded-full bg-pink" style={{ width: `${pct}%` }} /></span>
                  <span className="w-9 text-right text-muted">{pct}%</span>
                </div>
              ))}
            </div>
          </div>
          {t.pReviews.map(([stars, city, text]) => (
            <div key={text} className="flex flex-col gap-2 rounded-[18px] border-[1.5px] border-[#ECEAF3] p-4">
              <span className="flex items-center gap-2 text-[13px]"><span className="rounded-md bg-leaf px-1.5 py-0.5 font-black text-white">{stars} ★</span><b>[Customer name]</b><span className="text-muted">· {city}</span></span>
              <p className="text-[15px] leading-normal text-[#2F3455]">{text}</p>
              <span className="text-xs font-extrabold text-leaf">✓ {t.verified}</span>
            </div>
          ))}
        </section>
      </div>

      <section>
        <h2 className="h2 mb-3.5">{t.similar}</h2>
        <div className="scroll-row gap-3.5">
          {similar.map((x) => <div key={x.slug} className="shrink-0 basis-[200px] md:basis-[230px]"><ProductCard p={x} /></div>)}
        </div>
      </section>

      {/* Mobile buy bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2.5 border-t border-[#ECEAF3] bg-white px-4 pb-3 pt-2.5 shadow-[0_-4px_16px_rgba(29,33,64,0.1)] md:hidden">
        <button type="button" onClick={addThis} className="btn-navy h-[54px] text-base">{t.addToCart}</button>
        <Link href="/cart" onClick={addThis} className="btn-pink h-[54px] text-base">{t.buyNow}</Link>
      </div>
    </div>
  );
}
