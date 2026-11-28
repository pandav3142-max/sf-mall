// Shop settings the admin can change. In this UI-only phase they are kept in the
// browser (localStorage). Later they come from the database (e.g. a `settings` table).

export type DayHours = { open: boolean; from: string; to: string }; // "10:00", "19:00"

export type HeroSlideConfig = {
  id: string;
  imageUrl: string;
  mobileImageUrl?: string;
  href: string;
  useVideo?: boolean;
};

export type ShopSettings = {
  whatsappNumber: string; // international format, digits only, e.g. 919876543210
  videoCallEnabled: boolean;
  hours: DayHours[]; // index 0 = Sunday … 6 = Saturday
  heroVideoUrl: string; // mp4 / webm; empty = show slide image
  heroVideoPoster: string;
  heroSlides: HeroSlideConfig[];
};

export const defaultHeroSlides: HeroSlideConfig[] = [
  { id: 'gear', imageUrl: '/images/hero-gear.jpg', href: '/category/gear', useVideo: true },
  { id: 'toys', imageUrl: '/images/hero-toys.jpg', href: '/category/toys', useVideo: false },
  { id: 'gifts', imageUrl: '/images/hero-gifts.jpg', href: '/category/gifts', useVideo: false },
];

export const defaultSettings: ShopSettings = {
  whatsappNumber: '919999999999',
  videoCallEnabled: true,
  hours: [
    { open: false, from: '10:00', to: '14:00' },
    { open: true, from: '10:00', to: '19:00' },
    { open: true, from: '10:00', to: '19:00' },
    { open: true, from: '10:00', to: '19:00' },
    { open: true, from: '10:00', to: '19:00' },
    { open: true, from: '10:00', to: '19:00' },
    { open: true, from: '10:00', to: '17:00' },
  ],
  heroVideoUrl: '/videos/hero.webm',
  heroVideoPoster: '/images/hero-gear.jpg',
  heroSlides: defaultHeroSlides,
};

/** Merge stored settings with defaults so older localStorage entries keep working. */
export function mergeSettings(raw: Partial<ShopSettings> | null | undefined): ShopSettings {
  if (!raw) return defaultSettings;
  const slides =
    Array.isArray(raw.heroSlides) && raw.heroSlides.length === defaultHeroSlides.length
      ? raw.heroSlides.map((s, i) => ({ ...defaultHeroSlides[i], ...s }))
      : defaultHeroSlides;
  return {
    ...defaultSettings,
    ...raw,
    hours: Array.isArray(raw.hours) && raw.hours.length === 7 ? raw.hours : defaultSettings.hours,
    heroSlides: slides,
  };
}

const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + (m || 0);
};

export const fmtTime = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  const ap = h >= 12 ? 'pm' : 'am';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}${m ? ':' + String(m).padStart(2, '0') : ''} ${ap}`;
};

/** Is video calling open right now, and if not, when does it next open? */
export function callStatus(s: ShopSettings, now = new Date()) {
  if (!s.videoCallEnabled) return { open: false as const, next: null };
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const today = s.hours[day];
  if (today.open && mins >= toMin(today.from) && mins < toMin(today.to)) {
    return { open: true as const, until: today.to };
  }
  for (let i = 0; i < 7; i++) {
    const d = (day + i) % 7;
    const h = s.hours[d];
    if (!h.open) continue;
    if (i === 0 && mins >= toMin(h.from)) continue;
    return { open: false as const, next: { dayOffset: i, day: d, from: h.from } };
  }
  return { open: false as const, next: null };
}

export function waLink(number: string, text: string) {
  return `https://wa.me/${number.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
}
