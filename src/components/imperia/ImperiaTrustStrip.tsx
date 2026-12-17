'use client';

import React from 'react';
import { Building2, Ship } from 'lucide-react';
import { getImperiaCopy } from '@/data/imperia-locales';
import BrandLogo from '@/components/ui/BrandLogos';
import ScrollReveal from '@/components/ui/ScrollReveal';

function BrandTickerTrack({
  items,
  direction,
  durationSeconds,
}: {
  items: { name: string; category: string }[];
  direction: 'left' | 'right';
  durationSeconds: number;
}) {
  const looped = [...items, ...items];

  return (
    <div
      style={{ contain: 'layout paint' }}
      className="relative w-full max-w-full overflow-hidden pointer-events-none select-none touch-pan-y [mask-image:_linear-gradient(to_right,transparent_0,_black_44px,_black_calc(100%-44px),transparent_100%)]"
    >
      <div
        className={`flex items-center gap-12 sm:gap-16 lg:gap-20 py-2.5 ${
          direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right'
        }`}
        style={{ animationDuration: `${durationSeconds}s` }}
      >
        {looped.map((item, idx) => (
          <div
            key={`${item.name}-${idx}`}
            title={item.name}
            className="flex items-center justify-center shrink-0 h-12 opacity-85 hover:opacity-100 transition-opacity duration-200"
          >
            <BrandLogo name={item.name} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ImperiaTrustStrip({ lang = 'es' }: { lang?: string }) {
  const t = getImperiaCopy(lang).trust;

  return (
    <section className="relative z-10 w-full max-w-full -mt-12 pt-10 pb-16 bg-transparent overflow-hidden">
      <div className="relative z-10 w-full max-w-[1780px] mx-auto px-3 sm:px-6 space-y-8">
        {/* Verified Track Record Header — Flush-Left, Editorial Typography */}
        <ScrollReveal variant="fade-up" delay={40} duration={700}>
          <div className="text-left space-y-1.5 px-1 sm:px-2">
            <h2 className="font-mono text-xs sm:text-sm uppercase tracking-[0.22em] text-slate-200 font-semibold">
              {t.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-400 font-normal tracking-tight">
              {t.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* Wide Double Branded Tickers — Native Void Background, Pure Official Logos */}
        <div className="space-y-6">
          {/* Row 1: Verified Plants, Aerospace & High-Tech Ecosystem */}
          <ScrollReveal variant="fade-up" delay={140} duration={750}>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-sky-400/80 px-1 sm:px-2">
                <Building2 className="w-3.5 h-3.5 shrink-0" />
                <span>{t.row1Label}</span>
              </div>
              <BrandTickerTrack
                items={t.row1}
                direction="left"
                durationSeconds={54}
              />
            </div>
          </ScrollReveal>

          {/* Row 2: Global Logistics & Maritime Carriers */}
          <ScrollReveal variant="fade-up" delay={240} duration={750}>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-emerald-400/80 px-1 sm:px-2">
                <Ship className="w-3.5 h-3.5 shrink-0" />
                <span>{t.row2Label}</span>
              </div>
              <BrandTickerTrack
                items={t.row2}
                direction="right"
                durationSeconds={44}
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
