'use client';

import React from 'react';
import Link from 'next/link';
import {
  UserCheck,
  Wrench,
  Database,
  Clock,
  ArrowUpRight,
  Zap,
} from 'lucide-react';
import { getImperiaCopy } from '@/data/imperia-locales';

export default function ImperiaBentoGrid({ lang = 'es' }: { lang?: string }) {
  const t = getImperiaCopy(lang).bento;

  return (
    <section className="relative w-full py-20 bg-transparent text-white overflow-x-clip">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[340px] bg-sky-500/[0.06] rounded-full blur-[120px]" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs font-mono text-slate-300">
            <Zap className="w-3.5 h-3.5 text-sky-400" />
            <span>{t.kicker}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {t.title}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: 2-Cols Large (Principal Direct Model) */}
          <div className="md:col-span-2 rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-slate-950/80 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-xl flex flex-col justify-between group hover:border-sky-500/40 transition-all">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono">
                <UserCheck className="w-3.5 h-3.5" />
                <span>{t.card1Badge}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {t.card1Title}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
                {t.card1Desc}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
                <span>{t.card1Tag1}</span>
                <span>{t.card1Tag2}</span>
              </div>
              <Link
                href={`/${lang}/principal`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 group-hover:translate-x-1 transition-all"
              >
                <span>{t.card1Cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Card 2: Process Digitalization & OptiAsset CMMS (Priority 2) */}
          <div className="rounded-2xl bg-slate-900/70 border border-white/10 p-6 backdrop-blur-2xl shadow-xl flex flex-col justify-between group hover:border-blue-500/40 transition-all">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono">
                <Database className="w-3.5 h-3.5" />
                <span>{t.card3Badge}</span>
              </div>
              <h3 className="text-lg font-bold text-white">
                {t.card3Title}
              </h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                {t.card3Desc}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-white/10 text-xs font-mono text-blue-400">
              {t.card3Footer}
            </div>
          </div>

          {/* Card 3: Fractional Operations Leadership & Shop Floor Discipline (Priority 3) */}
          <div className="rounded-2xl bg-slate-900/70 border border-white/10 p-6 backdrop-blur-2xl shadow-xl flex flex-col justify-between group hover:border-emerald-500/40 transition-all">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
                <Wrench className="w-3.5 h-3.5" />
                <span>{t.card2Badge}</span>
              </div>
              <h3 className="text-lg font-bold text-white">
                {t.card2Title}
              </h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                {t.card2Desc}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-white/10 text-xs font-mono text-emerald-400">
              {t.card2Footer}
            </div>
          </div>

          {/* Card 4: 2-Cols Large (Closed Sprints & ROI) */}
          <div className="md:col-span-2 rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900/60 to-slate-950/80 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-xl flex flex-col justify-between group hover:border-purple-500/40 transition-all">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono">
                <Clock className="w-3.5 h-3.5" />
                <span>{t.card4Badge}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {t.card4Title}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed max-w-2xl">
                {t.card4Desc}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-400">
                <span className="text-emerald-400 font-semibold">{t.card4Tag1}</span>
                <span>{t.card4Tag2}</span>
              </div>
              <Link
                href={`/${lang}/pricing`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 group-hover:translate-x-1 transition-all"
              >
                <span>{t.card4Cta}</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
