'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import { categories, getCategory, products } from '@/lib/data';
import { useStore } from '@/components/Providers';
import { Breadcrumb, CategoryPhoto, Icon, ProductCard } from '@/components/ui';

export default function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const cat = getCategory(slug);
  const { t, tr } = useStore();
  const [sort, setSort] = useState(0);
  const [ages, setAges] = useState([true, false, false, false, false]);
  const [price, setPrice] = useState(-1);
  const [forI, setForI] = useState(2);
  const [cod, setCod] = useState(true);
  const [showFilter, setShowFilter] = useState(false);

  const items = useMemo(() => {
    const own = products.filter((p) => p.category === slug);
    let list = own.length >= 4 ? own : [...own, ...products.filter((p) => p.category !== slug)].slice(0, 12);
    if (price === 0) list = list.filter((p) => p.price < 300);
    if (price === 1) list = list.filter((p) => p.price >= 300 && p.price < 600);
    if (price === 2) list = list.filter((p) => p.price >= 600 && p.price < 1000);
    if (price === 3) list = list.filter((p) => p.price >= 1000);
    if (sort === 2) list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 3) list = [...list].sort((a, b) => b.price - a.price);
    if (sort === 1) list = [...list].reverse();
    return list;
  }, [slug, price, sort]);

  if (!cat) notFound();

  const applied = [...t.ages.filter((_, i) => ages[i]), ...(price >= 0 ? [t.prices[price]] : [])];
  const clear = () => { setAges([false, false, false, false, false]); setPrice(-1); setForI(2); };
  const chip = (on: boolean) => (on ? 'chip-on' : 'chip-off');

  const filterPanel = (
    <div className="flex flex-col gap-5 rounded-[22px] bg-haze p-5">
      <div className="flex items-center justify-between">
        <b className="text-lg">{t.filters}</b>
        <button type="button" onClick={clear} className="h-10 text-sm font-black text-pink">{t.clearAll}</button>
      </div>
      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-2.5 text-[15px] font-bold">{t.age}</legend>
        <div className="flex flex-wrap gap-2">
          {t.ages.map((a, i) => <button key={a} type="button" aria-pressed={ages[i]} onClick={() => setAges(ages.map((v, j) => (j === i ? !v : v)))} className={chip(ages[i])}>{a}</button>)}
        </div>
      </fieldset>
      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-2.5 text-[15px] font-bold">{t.price}</legend>
        <div className="flex flex-wrap gap-2">
          {t.prices.map((a, i) => <button key={a} type="button" aria-pressed={price === i} onClick={() => setPrice(price === i ? -1 : i)} className={chip(price === i)}>{a}</button>)}
        </div>
      </fieldset>
      <fieldset className="flex flex-col gap-2.5">
        <legend className="mb-2.5 text-[15px] font-bold">{t.forWho}</legend>
        <div className="flex flex-wrap gap-2">
          {t.fors.map((a, i) => <button key={a} type="button" aria-pressed={forI === i} onClick={() => setForI(i)} className={chip(forI === i)}>{a}</button>)}
        </div>
      </fieldset>
      <div className="flex flex-col gap-1">
        {[[t.codOnly, cod, () => setCod(!cod)], [t.rating4, false, undefined], [t.disc30, false, undefined]].map(([label, val, fn], i) => (
          <label key={i} className="flex min-h-10 items-center gap-2.5 text-[15px] font-bold">
            <input type="checkbox" defaultChecked={val as boolean} onChange={fn as (() => void) | undefined} className="h-5 w-5 accent-navy" />{label as string}
          </label>
        ))}
      </div>
      <button type="button" onClick={() => setShowFilter(false)} className="btn-pink h-[52px] text-base lg:hidden">{t.showProducts(items.length)}</button>
    </div>
  );

  return (
    <div className="wrap flex flex-col gap-4 pb-10 pt-3 md:gap-5 md:pt-5">
      <Breadcrumb items={[{ label: t.home, href: '/' }, { label: tr(cat.name) }]} />

      <section className="flex flex-wrap items-center justify-between gap-2 overflow-hidden rounded-[26px] px-[18px] py-5 md:px-9 md:py-7" style={{ background: `linear-gradient(135deg,${cat.tint[0]},${cat.tint[1]})` }}>
        <div className="flex min-w-[220px] flex-1 flex-col gap-2">
          <h1 className="font-display text-[32px] font-extrabold leading-none md:text-[44px]">{tr(cat.name)}</h1>
          <p className="text-[15px] leading-normal text-[#3D4263]">{tr(cat.sub)}</p>
          <span className="self-start rounded-full bg-white px-3 py-1.5 text-[13px] font-black text-navy">{items.length} {t.products}</span>
        </div>
        <div className="flex items-end">
          <div className="h-[116px] w-[116px] shrink-0 overflow-hidden rounded-3xl border-4 border-white/80 bg-white shadow-md md:h-[168px] md:w-[168px]">
            <CategoryPhoto cat={cat} />
          </div>
        </div>
      </section>

      <div className="scroll-row gap-2.5">
        {categories.map((c) => (
          <Link key={c.slug} href={`/category/${c.slug}`} aria-current={c.slug === slug ? 'page' : undefined}
            className={`flex h-12 shrink-0 items-center gap-2 rounded-full border-2 pl-[6px] pr-4 text-sm font-extrabold ${c.slug === slug ? 'border-pink bg-pink-soft text-pink-dark' : 'border-transparent bg-haze hover:border-line'}`}>
            <span className="h-9 w-9 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-black/5">
              <CategoryPhoto cat={c} />
            </span>
            {tr(c.name)}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2.5 lg:hidden">
        <label className="flex h-12 items-center justify-center gap-2 rounded-2xl border-[1.5px] border-line bg-white text-[15px] font-extrabold">
          <Icon name="sort" size={20} />
          <select value={sort} onChange={(e) => setSort(+e.target.value)} aria-label={t.sort} className="bg-transparent font-extrabold outline-none">
            {t.sorts.map((s, i) => <option key={s} value={i}>{s}</option>)}
          </select>
        </label>
        <button type="button" onClick={() => setShowFilter(!showFilter)} aria-expanded={showFilter} className="btn-navy h-12 text-[15px]"><Icon name="filter" size={20} />{t.filters} · {applied.length}</button>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <aside className={`${showFilter ? 'block' : 'hidden'} lg:sticky lg:top-[190px] lg:block lg:w-[270px] lg:shrink-0`}>{filterPanel}</aside>

        <section className="flex min-w-0 flex-1 flex-col gap-4">
          <div className="hidden items-center justify-between lg:flex">
            <b className="text-[15px]">{items.length} {t.products}</b>
            <label className="flex items-center gap-2 text-[15px] font-extrabold">{t.sort}
              <select value={sort} onChange={(e) => setSort(+e.target.value)} className="h-[46px] rounded-xl border-[1.5px] border-line bg-white px-3 text-[15px]">
                {t.sorts.map((s, i) => <option key={s} value={i}>{s}</option>)}
              </select>
            </label>
          </div>
          {applied.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {applied.map((a) => <span key={a} className="inline-flex h-[34px] items-center gap-1.5 rounded-full bg-lilac px-3 text-[13px] font-extrabold text-navy">{a} <span aria-hidden="true">×</span></span>)}
            </div>
          )}
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4 xl:grid-cols-4">
            {items.map((p) => <ProductCard key={p.slug} p={p} />)}
          </div>
          <div className="flex flex-col items-center gap-2.5 pt-2">
            <span className="text-sm text-muted">{t.showing(items.length, 248)}</span>
            <span className="h-1.5 w-[220px] overflow-hidden rounded-full bg-[#ECEAF3]"><span className="block h-full w-[5%] bg-pink" /></span>
            <button type="button" className="btn h-[50px] border-2 border-navy bg-white px-8 text-[15px] text-navy">{t.loadMore}</button>
          </div>
        </section>
      </div>
    </div>
  );
}
