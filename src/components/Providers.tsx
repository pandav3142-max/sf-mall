'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Lang, L } from '@/lib/data';
import { dict, type Dict } from '@/lib/i18n';
import { defaultSettings, mergeSettings, type ShopSettings } from '@/lib/settings';

export type CartLine = { slug: string; qty: number; variant?: string };

type Store = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
  tr: (x: L) => string;
  cart: CartLine[];
  add: (slug: string, qty?: number, variant?: string) => void;
  setQty: (slug: string, qty: number) => void;
  remove: (slug: string) => void;
  count: number;
  settings: ShopSettings;
  saveSettings: (s: ShopSettings) => void;
};

const Ctx = createContext<Store | null>(null);

// Sample cart so the cart page has something to show on first visit.
const starterCart: CartLine[] = [
  { slug: 'anti-colic-bottle-250', qty: 1, variant: '250 ml' },
  { slug: 'polka-party-frock', qty: 1 },
  { slug: 'bath-duck-set-3', qty: 2 },
];

export function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');
  const [cart, setCart] = useState<CartLine[]>(starterCart);
  const [settings, setSettings] = useState<ShopSettings>(defaultSettings);

  useEffect(() => {
    try {
      const st = localStorage.getItem('shopSettings');
      if (st) setSettings(mergeSettings(JSON.parse(st)));
      const l = localStorage.getItem('lang') as Lang | null;
      if (l && l in dict) setLangState(l);
      const c = localStorage.getItem('cart');
      if (c) setCart(JSON.parse(c));
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const save = (next: CartLine[]) => {
    setCart(next);
    try { localStorage.setItem('cart', JSON.stringify(next)); } catch {}
  };

  const value = useMemo<Store>(() => ({
    lang,
    setLang: (l) => { setLangState(l); try { localStorage.setItem('lang', l); } catch {} },
    t: dict[lang],
    tr: (x) => x[lang],
    cart,
    add: (slug, qty = 1, variant) => {
      const found = cart.find((c) => c.slug === slug);
      save(found ? cart.map((c) => (c.slug === slug ? { ...c, qty: Math.min(9, c.qty + qty) } : c)) : [...cart, { slug, qty, variant }]);
    },
    setQty: (slug, qty) => save(cart.map((c) => (c.slug === slug ? { ...c, qty: Math.max(1, Math.min(9, qty)) } : c))),
    remove: (slug) => save(cart.filter((c) => c.slug !== slug)),
    count: cart.reduce((a, c) => a + c.qty, 0),
    settings,
    saveSettings: (s) => { setSettings(s); try { localStorage.setItem('shopSettings', JSON.stringify(s)); } catch {} },
  }), [lang, cart, settings]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore must be used inside <Providers>');
  return s;
}
