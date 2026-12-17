'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle2,
  Calendar,
} from 'lucide-react';
import { getImperiaCopy } from '@/data/imperia-locales';
import ScrollReveal from '@/components/ui/ScrollReveal';

type IndustryKey = 'all' | 'semiconductor' | 'automotive' | 'distribution' | 'manufacturing';

const INDUSTRY_IMAGES: Record<string, string> = {
  semiconductor: '/images/cleanroom-semiconductor-packaging.jpg',
  automotive: '/images/automotive-oem-assembly.jpg',
  distribution: '/images/global-sourcing-logistics.jpg',
  manufacturing: '/images/systems-telemetry-backdrop.jpg',
};

export default function ImperiaIndustriesClient({ lang = 'es' }: { lang?: string }) {
  const t = getImperiaCopy(lang).industries;
  const [selected, setSelected] = useState<IndustryKey>('all');

  const visibleIndustries =
    selected === 'all' ? t.items : t.items.filter((ind) => ind.key === selected);

  return (
    <div className="space-y-10">
      {/* Vertical Selector Tabs */}
      <ScrollReveal variant="fade-up" delay={140} duration={600} immediate>
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
          {t.tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setSelected(tab.key)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selected === tab.key
                  ? 'bg-white text-slate-950 font-semibold shadow-md'
                  : 'bg-slate-900/70 text-slate-300 hover:bg-slate-800 border border-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </ScrollReveal>

      {/* Industry Cards Grid */}
      <div className="space-y-8">
        {visibleIndustries.map((ind, idx) => {
          const imageSrc = INDUSTRY_IMAGES[ind.key] || ind.image;
          return (
            <ScrollReveal
              key={`${selected}-${ind.id}`}
              variant="scale-up"
              delay={selected !== 'all' ? 40 : Math.min(idx * 80, 240)}
              duration={680}
              immediate={selected !== 'all' || idx === 0}
            >
            <article
              className="rounded-3xl bg-slate-900/60 border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-xl hover:border-sky-500/30 transition-all"
            >
              {/* Visual Left Panel */}
              <div className="lg:col-span-4 relative min-h-[240px] lg:min-h-full bg-slate-950">
                <Image
                  src={imageSrc}
                  alt={ind.title}
                  fill
                  className="object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 space-y-2">
                  <span className="inline-block text-[10px] font-mono px-2.5 py-1 rounded-full bg-slate-950/85 text-sky-300 border border-sky-500/30 backdrop-blur-md">
                    {ind.kicker}
                  </span>
                  <div className="text-xs font-mono text-slate-300 bg-slate-950/75 px-3 py-1.5 rounded-xl border border-white/10 backdrop-blur-md">
                    {ind.ecosystem}
                  </div>
                </div>
              </div>

              {/* Content Right Panel */}
              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                    {ind.title}
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-rose-400 font-semibold">
                        {t.challengesHeading}
                      </div>
                      <ul className="space-y-2 text-xs text-slate-300">
                        {ind.challenges.map((c) => (
                          <li key={c} className="flex items-start gap-2">
                            <span className="text-rose-400 font-bold mt-0.5">•</span>
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-semibold">
                        {t.interventionsHeading}
                      </div>
                      <ul className="space-y-2 text-xs text-slate-200">
                        {ind.interventions.map((inv) => (
                          <li key={inv} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{inv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* KPIs + Actions Footer */}
                <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-3">
                    {ind.kpis.map((kpi) => (
                      <div
                        key={kpi.label}
                        className="px-3 py-2 rounded-xl bg-slate-950/80 border border-white/10"
                      >
                        <div className="text-[10px] font-mono text-slate-400 uppercase">{kpi.label}</div>
                        <div className="text-sm font-bold font-mono text-sky-400">{kpi.value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      href={`/${lang}/services/${ind.serviceHref}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 text-xs font-medium text-white border border-white/10 transition-colors"
                    >
                      <span>{t.viewPillarBtn}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href={`/${lang}/book`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-slate-200 text-xs font-bold text-slate-950 transition-colors shadow-md"
                    >
                      <Calendar className="w-3.5 h-3.5 text-blue-600" />
                      <span>{t.bookBtn}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </article>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
}
