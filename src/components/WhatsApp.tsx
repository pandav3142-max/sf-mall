'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { callStatus, fmtTime, waLink } from '@/lib/settings';
import { useStore } from './Providers';

export function WaIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z" />
    </svg>
  );
}

export function VideoIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 7h12v10H3zM15 10l6-3v10l-6-3" />
    </svg>
  );
}

/** Re-render every minute so the "available now" status stays correct. */
function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export function useCallStatus() {
  const { t, settings } = useStore();
  const now = useNow();
  if (!now) return { open: false, label: '' };
  const s = callStatus(settings, now);
  if (s.open) return { open: true, label: t.waOpenNow(fmtTime(s.until)) };
  if (!s.next) return { open: false, label: t.waPaused };
  const when = s.next.dayOffset === 0 ? t.waToday : s.next.dayOffset === 1 ? t.waTomorrow : t.days[s.next.day];
  return { open: false, label: t.waOpensAt(when, fmtTime(s.next.from)) };
}

/** Big card used on the product page and order page. */
export function VideoCallCard({ message }: { message: string }) {
  const { t, settings } = useStore();
  const st = useCallStatus();
  const href = waLink(settings.whatsappNumber, message);
  return (
    <div className="flex flex-col gap-3 rounded-[20px] border-2 border-[#BDEBCD] bg-[#F2FBF5] p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#25D366] text-white"><VideoIcon size={24} /></span>
        <span className="flex flex-col gap-1">
          <b className="text-base leading-snug">{t.waTitle}</b>
          <span className="text-[13px] leading-snug text-[#3D4263]">{t.waSub}</span>
        </span>
      </div>
      {st.label && (
        <span className={`flex items-center gap-2 self-start rounded-full px-3 py-1 text-[13px] font-extrabold ${st.open ? 'bg-leaf-soft text-leaf-dark' : 'bg-lemon text-[#6B4A00]'}`}>
          <span className={`h-2 w-2 rounded-full ${st.open ? 'animate-pulse bg-leaf' : 'bg-[#C28A00]'}`} />{st.label}
        </span>
      )}
      <div className="grid gap-2 sm:grid-cols-2">
        <a href={href} target="_blank" rel="noopener noreferrer" className="btn h-[52px] bg-[#1C8B47] text-[15px] text-white hover:bg-[#166F39]"><VideoIcon size={20} />{t.waBtn}</a>
        <a href={href} target="_blank" rel="noopener noreferrer" className="btn h-[52px] border-2 border-[#1C8B47] bg-white text-[15px] text-[#1C8B47]"><WaIcon size={20} />{t.waChat}</a>
      </div>
      <span className="text-xs leading-snug text-muted">{t.waHow}</span>
    </div>
  );
}

/** Small link used next to each item in an order. */
export function SeeOnCallLink({ message }: { message: string }) {
  const { t, settings } = useStore();
  return (
    <a href={waLink(settings.whatsappNumber, message)} target="_blank" rel="noopener noreferrer"
      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#E7F8EE] px-3 text-xs font-extrabold text-[#166F39] hover:bg-[#D3F2E0]">
      <VideoIcon size={16} />{t.seeOnCall}
    </a>
  );
}

/** Floating WhatsApp button on every page (above the mobile bottom bar). */
export function WhatsAppFloat() {
  const { t, settings } = useStore();
  const path = usePathname();
  if (path.startsWith('/admin')) return null;
  const lifted = path.startsWith('/product') || path.startsWith('/cart') ? 'bottom-[92px]' : 'bottom-[84px]';
  return (
    <a href={waLink(settings.whatsappNumber, t.waMsgHelp)} target="_blank" rel="noopener noreferrer" aria-label={t.waChat}
      className={`fixed right-4 z-40 flex h-14 items-center gap-2 rounded-full bg-[#25D366] px-4 text-white shadow-[0_6px_20px_rgba(37,211,102,0.45)] hover:bg-[#1EBE5A] md:bottom-6 ${lifted}`}>
      <WaIcon size={28} /><span className="hidden text-sm font-black md:inline">{t.waFloat}</span>
    </a>
  );
}
