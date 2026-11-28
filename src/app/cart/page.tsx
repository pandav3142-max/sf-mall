'use client';

import Link from 'next/link';
import { useState } from 'react';
import { getProduct, rs } from '@/lib/data';
import { useStore } from '@/components/Providers';
import { Icon, Photo } from '@/components/ui';

type Pay = 'upi' | 'card' | 'cod';

export default function CartPage() {
  const { t, tr, cart, setQty, remove } = useStore();
  const [pay, setPay] = useState<Pay>('upi');
  const [coupon, setCoupon] = useState(true);
  const [code, setCode] = useState('FIRST10');

  const lines = cart.map((c) => ({ ...c, p: getProduct(c.slug)! })).filter((l) => l.p);
  const sub = lines.reduce((a, l) => a + l.p.price * l.qty, 0);
  const mrp = lines.reduce((a, l) => a + l.p.mrp * l.qty, 0);
  const couponAmt = coupon ? Math.min(100, Math.round(sub * 0.1)) : 0;
  const after = sub - couponAmt;
  const upiAmt = pay === 'upi' ? Math.round(after * 0.05) : 0;
  const total = after - upiAmt + (pay === 'cod' ? 40 : 0);
  const saved = mrp - total;
  const place = pay === 'cod' ? t.placeCod : `${t.pay} ${rs(total)}`;

  if (lines.length === 0) {
    return (
      <div className="wrap flex flex-col items-center gap-4 py-20 text-center">
        <div className="h-44 w-44 overflow-hidden rounded-3xl border-4 border-white shadow-lg"><Photo src="/images/products/teddy.jpg" /></div>
        <h1 className="h2">{t.emptyCart}</h1>
        <Link href="/" className="btn-pink h-[52px] px-8 text-base">{t.startShopping}</Link>
      </div>
    );
  }

  const payOptions: { id: Pay; short: string; label: string; sub: string; tag?: string; logo: string }[] = [
    { id: 'upi', short: 'UPI', label: t.upi, sub: t.upiSub, tag: t.extra5, logo: 'bg-sun text-ink' },
    { id: 'card', short: 'CARD', label: t.card, sub: t.cardSub, logo: 'bg-sky text-navy' },
    { id: 'cod', short: 'COD', label: t.cod, sub: t.codSub, tag: '+ ₹40', logo: 'bg-leaf-soft text-leaf-dark' },
  ];

  const summary = (
    <section className="card flex flex-col gap-3 p-[18px] text-[15px]">
      <b className="text-base">{t.priceDetails}</b>
      <Row label={t.totalMrp} value={rs(mrp)} />
      <Row label={t.mrpDiscount} value={`− ${rs(mrp - sub)}`} green />
      {coupon && <Row label={t.couponLine} value={`− ${rs(couponAmt)}`} green />}
      {pay === 'upi' && <Row label={t.upiLine} value={`− ${rs(upiAmt)}`} green />}
      <Row label={t.delivery} value={t.free} green />
      {pay === 'cod' && <Row label={t.codFee} value="+ ₹40" />}
      <div className="flex items-baseline justify-between border-t-2 border-dashed border-line pt-3"><b className="text-lg">{t.toPay}</b><b className="text-2xl">{rs(total)}</b></div>
      <span className="rounded-xl bg-leaf-soft p-2 text-center text-sm font-black text-leaf-dark">{t.saved} {rs(saved)}</span>
      <Link href="/order/LN-102938" className="btn-pink hidden h-14 text-[17px] md:flex">{place}</Link>
      <span className="text-xs leading-snug text-muted">{t.gst}</span>
      <span className="flex items-center justify-center gap-1.5 text-xs font-extrabold text-[#4A4F6A]"><Icon name="lock" size={16} />{t.secure}</span>
    </section>
  );

  return (
    <div className="bg-haze">
      <div className="wrap flex flex-col gap-[18px] pb-28 pt-3.5 md:pb-14 md:pt-6">
        <ol className="grid grid-cols-3 gap-2">
          {t.steps.map((s, i) => (
            <li key={s} className="flex flex-col gap-1.5 text-[13px] font-black">
              <span className={`block h-1.5 rounded-full ${i === 0 ? 'bg-leaf' : i === 1 ? 'bg-navy' : 'bg-pink'}`} />
              <span className={i === 0 ? 'text-leaf' : ''}>{i + 1}. {s}</span>
            </li>
          ))}
        </ol>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <div className="flex items-center gap-3 rounded-[18px] bg-leaf-soft px-4 py-3.5">
              <span className="h-11 w-11 shrink-0 overflow-hidden rounded-2xl border-2 border-white shadow-sm"><Photo src="/images/products/gift.jpg" /></span>
              <span className="flex flex-1 flex-col gap-1.5"><b className="text-sm text-leaf-dark">{t.freeShip}</b><span className="h-1.5 overflow-hidden rounded-full bg-[#B7E5C6]"><span className="block h-full w-full bg-leaf" /></span></span>
            </div>

            <section className="card px-[18px] py-1.5">
              <div className="flex items-center justify-between pb-1 pt-3"><h1 className="text-lg font-black">{t.myCart}</h1><span className="text-sm text-muted">{cart.reduce((a, c) => a + c.qty, 0)} {t.items}</span></div>
              {lines.map((l) => (
                <div key={l.slug} className="flex gap-3.5 border-t border-[#F0EEF6] py-3.5">
                  <Link href={`/product/${l.slug}`} className="h-[88px] w-[88px] shrink-0 overflow-hidden rounded-[18px] bg-haze"><Photo src={l.p.image} /></Link>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <b className="text-[15px] leading-snug">{tr(l.p.name)}</b>
                    {l.variant && <span className="text-[13px] text-muted">{l.variant}</span>}
                    <span className="flex flex-wrap items-baseline gap-1.5"><b className="text-[17px]">{rs(l.p.price * l.qty)}</b><s className="text-xs text-muted">{rs(l.p.mrp * l.qty)}</s><span className="text-xs font-black text-leaf">{t.youSave} {rs((l.p.mrp - l.p.price) * l.qty)}</span></span>
                    <div className="mt-1 flex flex-wrap items-center gap-2.5">
                      <div className="flex items-center rounded-xl border-[1.5px] border-line">
                        <button type="button" onClick={() => setQty(l.slug, l.qty - 1)} aria-label="Decrease" className="h-10 w-11 text-xl font-black">−</button>
                        <b className="min-w-[22px] text-center">{l.qty}</b>
                        <button type="button" onClick={() => setQty(l.slug, l.qty + 1)} aria-label="Increase" className="h-10 w-11 text-xl font-black">+</button>
                      </div>
                      <button type="button" className="h-10 text-[13px] font-extrabold text-muted">{t.saveLater}</button>
                      <button type="button" onClick={() => remove(l.slug)} className="h-10 text-[13px] font-extrabold text-[#B0174F]">{t.remove}</button>
                    </div>
                  </div>
                </div>
              ))}
            </section>

            <section className="card flex flex-col gap-2.5 p-[18px]">
              <div className="flex items-center justify-between"><b className="text-[17px]">{t.deliverAddr}</b><button type="button" className="h-10 text-sm font-black text-navy">{t.change}</button></div>
              <div className="flex gap-3 rounded-2xl border-2 border-navy bg-[#F4F3FF] p-3.5">
                <Icon name="home" className="mt-0.5 shrink-0 text-navy" />
                <div className="text-sm leading-relaxed text-[#2F3455]">
                  <b className="text-ink">[Customer name]</b> · <span className="rounded-md bg-white px-1.5 py-px text-xs font-extrabold">{t.homeTag}</span><br />
                  12, Shanti Nagar, Near Ram Mandir, Kalol, Gandhinagar, Gujarat – 382721<br />+91 98XXX XXXXX
                </div>
              </div>
              <span className="text-sm font-extrabold text-leaf">{t.eta}</span>
            </section>

            <section className="card flex flex-col gap-2.5 p-[18px]">
              <b className="text-[17px]">{t.payMethod}</b>
              {payOptions.map((o) => (
                <button key={o.id} type="button" onClick={() => setPay(o.id)} aria-pressed={pay === o.id}
                  className={`flex min-h-[68px] w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left ${pay === o.id ? 'border-[2.5px] border-pink bg-[#FFF4F8]' : 'border-2 border-line bg-white'}`}>
                  <span className={`h-[22px] w-[22px] shrink-0 rounded-full ${pay === o.id ? 'border-[7px] border-pink bg-white' : 'border-2 border-[#9AA0B8]'}`} />
                  <span className={`flex h-8 w-11 shrink-0 items-center justify-center rounded-lg text-[11px] font-black ${o.logo}`}>{o.short}</span>
                  <span className="flex flex-1 flex-col gap-0.5"><b className="text-[15px]">{o.label}</b><span className="text-xs text-[#4A4F6A]">{o.sub}</span></span>
                  {o.tag && <span className={`whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-black ${o.id === 'upi' ? 'bg-leaf-soft text-leaf-dark' : 'bg-[#F3F1FA] text-[#4A4F6A]'}`}>{o.tag}</span>}
                </button>
              ))}
              {pay === 'cod' && <span className="rounded-xl bg-lemon px-3 py-2.5 text-[13px] leading-snug text-[#6B4A00]">{t.codNote}</span>}
            </section>
          </div>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-[190px] lg:w-[380px] lg:shrink-0">
            <section className="card flex flex-col gap-2.5 p-[18px]">
              <b className="text-base">{t.coupon}</b>
              {coupon ? (
                <div className="flex items-center justify-between gap-2.5 rounded-[14px] border-2 border-dashed border-leaf bg-leaf-soft px-3 py-2.5">
                  <span className="flex flex-col"><b className="text-sm text-leaf-dark">{code.toUpperCase()}</b><span className="text-xs text-[#2F5A3E]">{t.youSave} {rs(couponAmt)}</span></span>
                  <button type="button" onClick={() => setCoupon(false)} className="h-10 font-black text-[#B0174F]">{t.remove}</button>
                </div>
              ) : (
                <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); if (code.trim()) setCoupon(true); }}>
                  <input value={code} onChange={(e) => setCode(e.target.value)} aria-label={t.coupon} className="h-12 min-w-0 flex-1 rounded-[14px] border-2 border-dashed border-pink px-3.5 text-[15px] font-black uppercase" />
                  <button type="submit" className="btn h-12 bg-ink px-[18px] text-white">{t.apply}</button>
                </form>
              )}
            </section>
            {summary}
          </aside>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-[#ECEAF3] bg-white px-4 pb-3 pt-2.5 shadow-[0_-4px_16px_rgba(29,33,64,0.1)] md:hidden">
        <span className="flex flex-col"><b className="text-xl">{rs(total)}</b><span className="text-xs font-extrabold text-leaf">{t.saved} {rs(saved)}</span></span>
        <Link href="/order/LN-102938" className="btn-pink h-[54px] flex-1 text-base">{place}</Link>
      </div>
    </div>
  );
}

function Row({ label, value, green }: { label: string; value: string; green?: boolean }) {
  return <div className="flex justify-between"><span>{label}</span><span className={green ? 'font-extrabold text-leaf' : ''}>{value}</span></div>;
}
