'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useStore } from '@/components/Providers';
import { useCallStatus, VideoIcon, WaIcon } from '@/components/WhatsApp';
import { defaultSettings, waLink, type HeroSlideConfig, type ShopSettings } from '@/lib/settings';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export default function AdminSettingsPage() {
  const { settings, saveSettings } = useStore();
  const [form, setForm] = useState<ShopSettings>(settings);
  const [saved, setSaved] = useState(false);
  const status = useCallStatus();

  useEffect(() => setForm(settings), [settings]);

  const set = <K extends keyof ShopSettings>(k: K, v: ShopSettings[K]) => { setForm({ ...form, [k]: v }); setSaved(false); };
  const setDay = (i: number, patch: Partial<ShopSettings['hours'][number]>) =>
    set('hours', form.hours.map((h, j) => (j === i ? { ...h, ...patch } : h)));
  const setSlide = (i: number, patch: Partial<HeroSlideConfig>) =>
    set('heroSlides', form.heroSlides.map((s, j) => (j === i ? { ...s, ...patch } : s)));
  const copyToWeekdays = () => set('hours', form.hours.map((h, j) => (j >= 1 && j <= 5 ? { ...form.hours[1] } : h)));
  const numberOk = /^\d{11,13}$/.test(form.whatsappNumber.replace(/\D/g, ''));
  const badDays = form.hours.filter((h) => h.open && h.from >= h.to).length;

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!numberOk || badDays) return;
    saveSettings({ ...form, whatsappNumber: form.whatsappNumber.replace(/\D/g, '') });
    setSaved(true);
  };

  return (
    <div className="bg-haze">
      <form onSubmit={save} className="wrap flex flex-col gap-5 pb-32 pt-5 md:pt-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-pink">Admin</span>
            <h1 className="h2">WhatsApp & banner settings</h1>
            <p className="mt-1 text-sm text-muted">Demo only: settings are saved in this browser. They will be stored in the database once the backend is built.</p>
          </div>
          <Link href="/" className="text-sm font-black text-navy">← View store</Link>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_380px] lg:items-start">
          <div className="flex flex-col gap-5">
            {/* WhatsApp */}
            <section className="card flex flex-col gap-4 p-5">
              <h2 className="flex items-center gap-2 text-lg font-black"><span className="text-[#25D366]"><WaIcon /></span>WhatsApp</h2>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-extrabold">Business WhatsApp number (with country code)</span>
                <input value={form.whatsappNumber} onChange={(e) => set('whatsappNumber', e.target.value)} inputMode="tel" placeholder="919876543210"
                  className={`h-12 rounded-xl border-2 px-3.5 text-base font-bold ${numberOk ? 'border-line' : 'border-pink'}`} />
                {!numberOk && <span className="text-xs font-bold text-pink-dark">Enter 91 followed by the 10-digit mobile number, e.g. 919876543210</span>}
              </label>
              <label className="flex min-h-11 items-center gap-3 text-[15px] font-extrabold">
                <input type="checkbox" checked={form.videoCallEnabled} onChange={(e) => set('videoCallEnabled', e.target.checked)} className="h-5 w-5 accent-navy" />
                Allow customers to request a video call to see products
              </label>
            </section>

            {/* Hours */}
            <section className="card flex flex-col gap-3 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 text-lg font-black"><VideoIcon />Video call timings</h2>
                <button type="button" onClick={copyToWeekdays} className="h-10 rounded-xl px-3 text-sm font-black text-navy hover:bg-haze">Copy Monday to Mon–Fri</button>
              </div>
              <p className="text-sm text-muted">Outside these hours customers see when the next slot opens. They can still send a WhatsApp message.</p>
              <div className="flex flex-col divide-y divide-[#F0EEF6]">
                {form.hours.map((h, i) => {
                  const bad = h.open && h.from >= h.to;
                  return (
                    <div key={DAYS[i]} className="flex flex-wrap items-center gap-3 py-2.5">
                      <label className="flex w-36 items-center gap-2.5 text-[15px] font-extrabold">
                        <input type="checkbox" checked={h.open} onChange={(e) => setDay(i, { open: e.target.checked })} className="h-5 w-5 accent-navy" />{DAYS[i]}
                      </label>
                      {h.open ? (
                        <span className="flex items-center gap-2">
                          <input type="time" value={h.from} onChange={(e) => setDay(i, { from: e.target.value })} aria-label={`${DAYS[i]} from`} className={`h-11 rounded-xl border-2 px-2 font-bold ${bad ? 'border-pink' : 'border-line'}`} />
                          <span className="text-sm text-muted">to</span>
                          <input type="time" value={h.to} onChange={(e) => setDay(i, { to: e.target.value })} aria-label={`${DAYS[i]} to`} className={`h-11 rounded-xl border-2 px-2 font-bold ${bad ? 'border-pink' : 'border-line'}`} />
                        </span>
                      ) : (
                        <span className="text-sm font-bold text-muted">Closed</span>
                      )}
                      {bad && <span className="text-xs font-bold text-pink-dark">End time must be after start time</span>}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Banner video */}
            <section className="card flex flex-col gap-4 p-5">
              <h2 className="text-lg font-black">Home banner video</h2>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-extrabold">Video link (MP4 or WebM)</span>
                <input value={form.heroVideoUrl} onChange={(e) => set('heroVideoUrl', e.target.value)} placeholder="https://… or /videos/hero.mp4" className="h-12 rounded-xl border-2 border-line px-3.5 text-base" />
                <span className="text-xs text-muted">Leave empty to show the illustrated banner. Keep the video short (10–20 s), silent, under 5 MB, 1280×720 or larger. Later this becomes an upload button (stored on Cloudflare R2).</span>
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-extrabold">Poster image link (shown while the video loads, optional)</span>
                <input value={form.heroVideoPoster} onChange={(e) => set('heroVideoPoster', e.target.value)} className="h-12 rounded-xl border-2 border-line px-3.5 text-base" />
              </label>
              {form.heroVideoUrl && (
                <video key={form.heroVideoUrl} src={form.heroVideoUrl} poster={form.heroVideoPoster || undefined} muted loop autoPlay playsInline className="aspect-video w-full rounded-2xl bg-ink object-cover" />
              )}
            </section>

            {/* Hero carousel slides */}
            <section className="card flex flex-col gap-4 p-5">
              <div>
                <h2 className="text-lg font-black">Hero carousel slides</h2>
                <p className="mt-1 text-sm text-muted">Customize the 3 full-width slides on the homepage. Leave image empty to use the illustrated fallback.</p>
              </div>
              <div className="flex flex-col gap-4">
                {form.heroSlides.map((s, i) => (
                  <div key={s.id} className="flex flex-col gap-3 rounded-2xl border-2 border-line p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <b className="text-base">Slide {i + 1} · {s.id.toUpperCase()}</b>
                      <label className="flex items-center gap-2 text-sm font-extrabold">
                        <input type="checkbox" checked={!!s.useVideo} onChange={(e) => setSlide(i, { useVideo: e.target.checked })} className="h-4 w-4 accent-navy" />
                        Use hero video on this slide
                      </label>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <label className="flex flex-col gap-1">
                        <span className="text-xs font-extrabold text-muted">Desktop image URL</span>
                        <input value={s.imageUrl} onChange={(e) => setSlide(i, { imageUrl: e.target.value })} placeholder="/images/hero-gear.jpg" className="h-11 rounded-xl border-2 border-line px-3 text-sm" />
                      </label>
                      <label className="flex flex-col gap-1">
                        <span className="text-xs font-extrabold text-muted">Destination path</span>
                        <input value={s.href} onChange={(e) => setSlide(i, { href: e.target.value })} placeholder="/category/gear" className="h-11 rounded-xl border-2 border-line px-3 text-sm" />
                      </label>
                    </div>
                    {s.imageUrl && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={s.imageUrl} alt={`Slide ${i + 1} preview`} className="aspect-[16/5] w-full rounded-xl bg-haze object-cover" />
                    )}
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Preview */}
          <aside className="flex flex-col gap-4 lg:sticky lg:top-[190px]">
            <section className="card flex flex-col gap-3 p-5">
              <b className="text-base">What customers see now</b>
              <span className={`self-start rounded-full px-3 py-1 text-[13px] font-extrabold ${status.open ? 'bg-leaf-soft text-leaf-dark' : 'bg-lemon text-[#6B4A00]'}`}>{status.label || '…'}</span>
              <span className="text-xs text-muted">Based on the saved settings. Press Save to update.</span>
              <a href={waLink(settings.whatsappNumber, 'Test message from the store admin')} target="_blank" rel="noopener noreferrer" className="btn h-12 border-2 border-[#1C8B47] text-sm text-[#1C8B47]"><WaIcon size={18} />Test the WhatsApp link</a>
            </section>
            <button type="button" onClick={() => { setForm(defaultSettings); setSaved(false); }} className="btn h-12 border-2 border-line bg-white text-sm">Reset to defaults</button>
          </aside>
        </div>

        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#ECEAF3] bg-white py-3 shadow-[0_-4px_16px_rgba(29,33,64,0.08)]">
          <div className="wrap flex items-center justify-end gap-3">
            {saved && <span className="text-sm font-extrabold text-leaf">✓ Saved</span>}
            {(!numberOk || badDays > 0) && <span className="text-sm font-bold text-pink-dark">Fix the highlighted fields</span>}
            <button type="submit" disabled={!numberOk || badDays > 0} className="btn-pink h-12 px-8 text-base disabled:opacity-50">Save settings</button>
          </div>
        </div>
      </form>
    </div>
  );
}
