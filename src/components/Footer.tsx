'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { categories } from '@/lib/data';
import { waLink } from '@/lib/settings';
import { useStore } from './Providers';
import { Icon, type IconName } from './ui';

export function Footer() {
  const { t, tr, count, settings } = useStore();
  const path = usePathname();
  const hideNav = path.startsWith('/product') || path.startsWith('/cart') || path.startsWith('/admin');
  const trustIcons: IconName[] = ['cash', 'ret', 'shield', 'truck'];
  const nav: { href: string; icon: IconName; label: string; on: boolean; badge?: number }[] = [
    { href: '/', icon: 'home', label: t.navHome, on: path === '/' },
    { href: '/category/feeding', icon: 'grid', label: t.navCats, on: path.startsWith('/category') },
    { href: '/category/toys', icon: 'tag', label: t.navOffers, on: false },
    { href: '/cart', icon: 'cart', label: t.navCart, on: path.startsWith('/cart'), badge: count },
    { href: '/order/LN-102938', icon: 'user', label: t.navAccount, on: path.startsWith('/order') },
  ];

  return (
    <>
      <div className="bg-[#F3F1FA]">
        <div className="wrap grid grid-cols-2 gap-3.5 py-6 md:grid-cols-4">
          {t.trust.map(([title, sub], i) => (
            <div key={title} className="flex items-center gap-3">
              <span className="flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-[14px] bg-white text-navy"><Icon name={trustIcons[i]} size={24} /></span>
              <span className="flex flex-col gap-0.5"><b className="text-sm">{title}</b><span className="text-xs text-muted">{sub}</span></span>
            </div>
          ))}
        </div>
      </div>

      <footer className={`bg-ink text-[#C9CCE0] ${hideNav ? '' : 'pb-[72px] md:pb-0'}`}>
        <div className="wrap grid grid-cols-1 gap-7 py-9 text-sm leading-relaxed sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-2.5">
            <b className="font-display text-[28px] font-extrabold leading-none text-[#FF8FB8]">little<span className="text-white">nest</span></b>
            <span>{t.about}</span>
            <a href={waLink(settings.whatsappNumber, t.waMsgHelp)} target="_blank" rel="noopener noreferrer" className="btn self-start bg-leaf px-4 text-white"><Icon name="chat" size={18} />{t.whatsapp}</a>
          </div>
          <div className="flex flex-col">
            <b className="mb-1 text-[15px] text-white">{t.fShop}</b>
            {categories.slice(0, 5).map((c) => <Link key={c.slug} href={`/category/${c.slug}`} className="hover:text-white">{tr(c.name)}</Link>)}
          </div>
          <div className="flex flex-col">
            <b className="mb-1 text-[15px] text-white">{t.fHelp}</b>
            {t.helpLinks.map((l) => <Link key={l} href="/order/LN-102938" className="hover:text-white">{l}</Link>)}
          </div>
          <div className="flex flex-col">
            <b className="mb-1 text-[15px] text-white">{t.fPolicy}</b>
            {t.policyLinks.map((l) => <a key={l} href="#" className="hover:text-white">{l}</a>)}
          </div>
        </div>
        <div className="wrap flex flex-wrap justify-between gap-2.5 border-t border-[#343a63] py-4 text-[13px]">
          <span>© 2026 [Business name] · GSTIN [NUMBER]</span>
          <span className="flex flex-wrap gap-2">
            {['UPI', 'VISA', 'RuPay', 'COD'].map((x) => <span key={x} className="rounded-md bg-white px-2 py-0.5 font-black text-ink">{x}</span>)}
          </span>
        </div>
      </footer>

      {!hideNav && (
        <nav aria-label="Main" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 border-t border-[#ECEAF3] bg-white px-1 pb-2 pt-1.5 shadow-[0_-4px_16px_rgba(29,33,64,0.08)] md:hidden">
          {nav.map((n) => (
            <Link key={n.label} href={n.href} className={`relative flex min-h-[52px] flex-col items-center justify-center gap-0.5 text-[11px] ${n.on ? 'font-black text-pink' : 'font-bold text-[#4A4F6A]'}`}>
              <Icon name={n.icon} size={24} />
              {n.label}
              {!!n.badge && <span className="absolute right-[22%] top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-pink px-1 text-[11px] font-black text-white">{n.badge}</span>}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
