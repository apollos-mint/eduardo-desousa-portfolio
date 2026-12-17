'use client';

import React from 'react';
import Link from 'next/link';
import {
  Building2,
  Cpu,
  Ship,
  CheckCircle2,
  ArrowUpRight,
  BarChart2,
} from 'lucide-react';
import { getImperiaCopy } from '@/data/imperia-locales';
import ScrollReveal from '@/components/ui/ScrollReveal';

const CASE_STYLES = [
  { icon: Ship, badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/20' },
  { icon: Cpu, badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/20' },
  { icon: Building2, badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
];

export default function ImperiaCaseCarousel({ lang = 'es' }: { lang?: string }) {
  const t = getImperiaCopy(lang).cases;

  return (
    <section className="relative w-full max-w-full py-10 sm:py-14 bg-transparent text-white overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 right-1/4 -translate-y-1/2 w-[240px] h-[200px] sm:w-[480px] sm:h-[320px] bg-emerald-500/[0.05] rounded-full blur-[120px]" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <ScrollReveal variant="slide-left" delay={0} duration={720} className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs font-mono text-slate-300">
              <BarChart2 className="w-3.5 h-3.5 text-sky-400" />
              <span>{t.kicker}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {t.title}
            </h2>
          </ScrollReveal>
          <ScrollReveal variant="slide-right" delay={120} duration={720}>
            <p className="text-slate-400 text-xs sm:text-sm max-w-md">
              {t.subtitle}
            </p>
          </ScrollReveal>
        </div>

        {/* 3 Case Study Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.items.map((c, idx) => {
            const style = CASE_STYLES[idx % CASE_STYLES.length];
            const Icon = style.icon;
            return (
              <ScrollReveal key={idx} variant="scale-up" delay={80 + idx * 100} duration={750} className="h-full">
                <div
                  className="h-full rounded-2xl bg-slate-900/60 border border-white/10 p-6 backdrop-blur-2xl shadow-xl flex flex-col justify-between hover:border-sky-500/30 transition-all group"
                >
                  <div className="space-y-4">
                    {/* Icon & Location */}
                    <div className="flex items-center justify-between">
                      <div className={`p-2.5 rounded-xl border ${style.badgeColor}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-mono text-slate-400">
                        {c.location}
                      </span>
                    </div>

                    {/* Title & Role */}
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-sky-300 transition-colors">
                        {c.title}
                      </h3>
                      <p className="text-xs font-mono text-slate-400 mt-1">
                        {c.role}
                      </p>
                    </div>

                    {/* Metrics Badges */}
                    <div className="space-y-1.5 pt-2 border-t border-white/5">
                      {c.metrics.map((m, mIdx) => (
                        <div key={mIdx} className="flex justify-between items-center text-xs p-1.5 rounded bg-slate-950/50">
                          <span className="text-slate-400">{m.label}</span>
                          <span className="font-mono font-semibold text-white">{m.value}</span>
                        </div>
                      ))}
                    </div>

                    {/* Description */}
                    <p className="text-xs text-slate-300 leading-relaxed pt-2">
                      {c.description}
                    </p>
                  </div>

                  {/* Footer Check */}
                  <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {t.verifiedLabel}
                    </span>
                    <Link
                      href={`/${lang}/principal`}
                      className="text-slate-300 hover:text-white font-medium inline-flex items-center gap-1"
                    >
                      <span>{t.viewTrackCta}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
