'use client';

import Link from 'next/link';
import type { Lang } from '@/lib/data';
import { categories } from '@/lib/data';
import { useStore } from './Providers';
import { Icon } from './ui';

const langs: { id: Lang; short: string; full: string }[] = [
  { id: 'en', short: 'EN', full: 'English' },
  { id: 'gu', short: 'ગુ', full: 'ગુજરાતી' },
  { id: 'hi', short: 'हि', full: 'हिंदी' },
];

export function Header() {
  const { t, tr, lang, setLang, count } = useStore();
  return (
    <header className="sticky top-0 z-40 border-b border-[#ECEAF3] bg-white">
      <div className="bg-navy text-white">
        <div className="wrap flex flex-wrap justify-center gap-x-6 gap-y-1 py-2 text-center text-[13px] font-bold">
          <span>{t.strip1}</span>
          <span className="hidden text-[#FFD970] md:inline">{t.strip2}</span>
        </div>
      </div>

      <div className="wrap flex flex-wrap items-center gap-x-2 gap-y-2.5 pb-1 pt-2.5 md:gap-x-4 md:py-3.5">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Home">
          <span className="hidden h-10 w-10 items-center justify-center rounded-xl bg-pink-soft text-pink sm:flex"><Icon name="heart" size={26} stroke={2.2} /></span>
          <span className="flex flex-col leading-none">
            <b className="font-display text-[24px] font-extrabold text-pink sm:text-[26px]">little<span className="text-navy">nest</span></b>
            <span className="text-[9px] font-extrabold tracking-[1px] text-muted sm:text-[10px]">[BRAND NAME]</span>
          </span>
        </Link>

        <button type="button" className="hidden h-12 items-center gap-2 px-3 text-left md:flex">
          <Icon name="pin" className="text-pink" />
          <span className="flex flex-col leading-tight"><span className="text-xs text-muted">{t.deliverTo}</span><b className="text-sm">Ahmedabad 380001</b></span>
        </button>

        <label className="order-3 flex h-[52px] flex-[1_1_100%] items-center gap-2.5 rounded-2xl border-[1.5px] border-[#E4E0F2] bg-haze pl-4 pr-[7px] md:order-none md:flex-[1_1_300px]">
          <Icon name="search" className="text-muted" stroke={2.2} />
          <input type="search" placeholder={t.search} aria-label={t.search} className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted" />
          <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] bg-white text-navy"><Icon name="mic" size={20} stroke={2.2} /></span>
        </label>

        <div className="ml-auto flex items-center gap-1.5">
          <div role="group" aria-label="Language" className="flex gap-0.5 rounded-full bg-[#F3F1FA] p-[3px]">
            {langs.map((l) => (
              <button key={l.id} type="button" onClick={() => setLang(l.id)} aria-pressed={lang === l.id}
                className={`h-10 min-w-10 rounded-full px-2.5 text-[13px] font-extrabold md:px-3 ${lang === l.id ? 'bg-navy text-white' : 'text-ink hover:bg-white'}`}>
                <span className="md:hidden">{l.short}</span><span className="hidden md:inline">{l.full}</span>
              </button>
            ))}
          </div>
          <Link href="/order/LN-102938" className="hidden h-12 items-center gap-1.5 px-2.5 text-sm font-extrabold md:flex"><Icon name="user" size={24} />{t.login}</Link>
          <Link href="/cart" aria-label={t.cart} className="relative flex h-12 items-center gap-2 rounded-2xl bg-pink-soft px-3 text-sm font-black text-pink">
            <Icon name="cart" size={24} stroke={2.2} />
            <span className="hidden md:inline">{t.cart}</span>
            {count > 0 && <span className="absolute right-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-pink px-1 text-[11px] font-black text-white">{count}</span>}
          </Link>
        </div>

        <button type="button" className="order-4 flex h-9 flex-[1_1_100%] items-center gap-1.5 px-1 text-left text-[13px] md:hidden">
          <Icon name="pin" size={16} className="text-pink" stroke={2.2} />
          {t.deliverTo} <b>Ahmedabad 380001</b> <span className="font-extrabold text-navy">›</span>
        </button>
      </div>

      <nav aria-label="Categories" className="wrap hidden gap-1 overflow-x-auto pb-2.5 md:flex">
        <Link href="/category/feeding" className="flex h-10 shrink-0 items-center gap-2 rounded-xl bg-navy px-3.5 text-sm font-extrabold text-white"><Icon name="menu" size={18} stroke={2.2} />{t.allCategories}</Link>
        {categories.slice(0, 9).map((c) => (
          <Link key={c.slug} href={`/category/${c.slug}`} className="flex h-10 shrink-0 items-center rounded-xl px-3 text-sm font-bold hover:bg-haze">{tr(c.name)}</Link>
        ))}
        <Link href="/category/toys" className="flex h-10 shrink-0 items-center rounded-xl px-3 text-sm font-black text-pink">{t.offers}</Link>
      </nav>
    </header>
  );
}
