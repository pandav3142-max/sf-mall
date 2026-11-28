'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { getProduct, rs } from '@/lib/data';
import { useStore } from '@/components/Providers';
import { Icon, Photo } from '@/components/ui';
import { SeeOnCallLink, VideoCallCard } from '@/components/WhatsApp';

const orderLines = [{ slug: 'anti-colic-bottle-250', qty: 1, meta: '250 ml' }, { slug: 'polka-party-frock', qty: 1, meta: '1–2 y' }, { slug: 'bath-duck-set-3', qty: 2, meta: '' }];
const DONE = 3;

export default function OrderPage() {
  const { id } = useParams<{ id: string }>();
  const { t, tr } = useStore();
  const lines = orderLines.map((l) => ({ ...l, p: getProduct(l.slug)! }));
  const paid = lines.reduce((a, l) => a + l.p.price * l.qty, 0);

  return (
    <div className="bg-haze">
      <div className="wrap flex flex-col gap-[18px] pb-10 pt-3.5 md:pb-14 md:pt-6">
        <section className="relative flex flex-wrap items-center gap-4 overflow-hidden rounded-[28px] bg-gradient-to-br from-leaf-soft to-[#BDEBCD] px-5 py-[22px] md:px-9 md:py-7">
          <span className="absolute left-[12%] top-[18px] h-2.5 w-2.5 rotate-[20deg] rounded-sm bg-sun" />
          <span className="absolute right-[18%] top-10 h-2 w-2 rounded-full bg-pink" />
          <span className="absolute bottom-[30px] left-[30%] h-1.5 w-3 -rotate-[25deg] rounded-sm bg-[#4DB6F5]" />
          <div className="h-24 w-24 shrink-0 overflow-hidden rounded-3xl border-4 border-white/90 shadow-md md:h-36 md:w-36"><Photo src="/images/products/teddy.jpg" /></div>
          <div className="z-[1] flex min-w-[260px] flex-1 flex-col gap-2">
            <span className="flex items-center gap-1.5 self-start rounded-full bg-leaf px-3 py-1.5 text-[13px] font-black text-white"><Icon name="check" size={16} stroke={3} />{t.placed}</span>
            <h1 className="font-display text-[26px] font-extrabold leading-tight md:text-4xl">{t.thanks}</h1>
            <span className="text-[15px] leading-normal text-[#3D4263]">{t.order} <b>#{id}</b> · {t.sent}</span>
          </div>
        </section>

        <div className="flex flex-col gap-5 lg:flex-row lg:items-start">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <section className="card p-5">
              <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                <b className="text-[19px]">{t.trackTitle}</b>
                <span className="rounded-full bg-leaf-soft px-3 py-1.5 text-sm font-black text-leaf">{t.arriving}</span>
              </div>

              {/* vertical on mobile */}
              <ol className="md:hidden">
                {t.tSteps.map((s, i) => (
                  <li key={s} className="flex gap-3.5">
                    <div className="flex flex-col items-center">
                      <Dot i={i} />
                      {i < t.tSteps.length - 1 && <span className={`min-h-6 w-[3px] flex-1 ${i < DONE - 1 ? 'bg-leaf' : 'bg-line'}`} />}
                    </div>
                    <div className="flex flex-col gap-0.5 pb-[18px]"><b className={`text-[15px] ${i > DONE ? 'font-bold text-muted' : ''}`}>{s}</b><span className="text-xs text-muted">{t.tWhens[i]}</span></div>
                  </li>
                ))}
              </ol>

              {/* horizontal on tablet / desktop */}
              <ol className="hidden grid-cols-5 md:grid">
                {t.tSteps.map((s, i) => (
                  <li key={s} className="flex flex-col items-center gap-2 text-center">
                    <div className="flex w-full items-center">
                      <span className={`h-1 flex-1 rounded ${i === 0 ? 'bg-transparent' : i < DONE ? 'bg-leaf' : 'bg-line'}`} />
                      <Dot i={i} />
                      <span className={`h-1 flex-1 rounded ${i === t.tSteps.length - 1 ? 'bg-transparent' : i < DONE - 1 ? 'bg-leaf' : 'bg-line'}`} />
                    </div>
                    <b className={`text-[15px] ${i > DONE ? 'font-bold text-muted' : ''}`}>{s}</b>
                    <span className="px-1 text-xs leading-snug text-muted">{t.tWhens[i]}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-[18px] flex flex-wrap items-center justify-between gap-2.5 rounded-2xl bg-haze p-3.5">
                <span className="text-sm leading-normal">{t.courier}: <b>Delhivery</b><br />AWB <b>1490 2217 6631</b></span>
                <a href="#" className="btn h-11 border-2 border-navy px-4 text-sm text-navy">{t.live} →</a>
              </div>
            </section>

            <section className="card flex flex-col gap-3 p-5">
              <b className="text-lg">{t.orderItems}</b>
              {lines.map((l) => (
                <div key={l.slug} className="flex items-center gap-3">
                  <span className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-haze"><Photo src={l.p.image} /></span>
                  <span className="flex min-w-0 flex-1 flex-col items-start gap-1"><b className="text-[15px]">{tr(l.p.name)}</b><span className="text-[13px] text-muted">{l.meta && `${l.meta} · `}{t.qty} {l.qty}</span><SeeOnCallLink message={t.waMsgOrder(id, tr(l.p.name))} /></span>
                  <b className="text-base">{rs(l.p.price * l.qty)}</b>
                </div>
              ))}
              <div className="flex justify-between border-t-2 border-dashed border-line pt-3 text-base"><b>{t.paidUpi}</b><b>{rs(paid)}</b></div>
            </section>
          </div>

          <aside className="flex flex-col gap-4 lg:w-[380px] lg:shrink-0">
            <VideoCallCard message={t.waMsgOrder(id, lines.map((l) => tr(l.p.name)).join(', '))} />
            <section className="card flex flex-col gap-2.5 p-5">
              <b className="text-[17px]">{t.needHelp}</b>
              <button type="button" className="btn h-[52px] border-2 border-line bg-white text-[15px]"><Icon name="download" size={20} />{t.invoice}</button>
              <span className="text-center text-[13px] text-muted">{t.cancelNote}</span>
            </section>
            <section className="flex items-start gap-3 rounded-3xl bg-lemon p-[18px]">
              <Icon name="box" size={26} className="shrink-0 text-[#8A5A00]" />
              <span className="flex flex-col gap-1 text-sm leading-normal text-[#4A3A10]"><b className="text-ink">{t.dmgTitle}</b>{t.dmg}</span>
            </section>
            <Link href="/" className="btn-pink h-14 text-base">{t.continueShop}</Link>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Dot({ i }: { i: number }) {
  const cls = i < DONE ? 'bg-leaf text-white' : i === DONE ? 'border-[3px] border-pink bg-white' : 'border-2 border-[#C9CCDB] bg-white';
  return <span className={`flex h-[30px] w-[30px] shrink-0 items-center justify-center rounded-full text-[15px] font-black ${cls}`}>{i < DONE ? '✓' : ''}</span>;
}
