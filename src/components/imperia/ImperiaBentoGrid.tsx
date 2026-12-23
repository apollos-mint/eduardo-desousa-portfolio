'use client';

import React, { useEffect, useState } from 'react';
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
import ScrollReveal from '@/components/ui/ScrollReveal';

const BENTO_BG_CLIPS = [
  '/videos/bento-forklift-factory.mp4',
  '/videos/bento-factory-machine.mp4',
  '/videos/bento-logistics-handling.mp4',
] as const;

export default function ImperiaBentoGrid({ lang = 'es' }: { lang?: string }) {
  const t = getImperiaCopy(lang).bento;
  const [clipIdx, setClipIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setClipIdx((prev) => (prev + 1) % BENTO_BG_CLIPS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full max-w-full py-14 sm:py-20 bg-[#030407] text-white overflow-hidden">
      {/* Dynamic Video Background Layer with Seamless Top/Bottom Alpha Mask */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,#000_14%,#000_86%,transparent_100%)]"
        aria-hidden="true"
      >
        {BENTO_BG_CLIPS.map((src, idx) => (
          <video
            key={src}
            src={src}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            className={`absolute inset-0 w-full h-full object-cover scale-[1.04] brightness-[0.92] contrast-[1.06] transition-opacity duration-1000 ease-out ${
              idx === clipIdx ? 'opacity-[0.58]' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-[#030407]/70 via-[#030407]/25 to-[#030407]/75" />
      </div>

      {/* Animated Ambient Radial Glows */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[220px] sm:w-[540px] sm:h-[340px] bg-sky-500/[0.09] rounded-full blur-[120px] animate-pulse"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[220px] h-[200px] sm:w-[460px] sm:h-[300px] bg-emerald-500/[0.07] rounded-full blur-[120px] animate-pulse"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        {/* Section Header with Staggered Dynamic Transitions */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <ScrollReveal variant="scale-up" delay={0} duration={650}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-sky-400/25 text-xs font-mono text-sky-200 shadow-lg shadow-sky-500/10 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-ping" />
              <Zap className="w-3.5 h-3.5 text-sky-400" />
              <span className="tracking-wider">{t.kicker}</span>
            </div>
          </ScrollReveal>
          <ScrollReveal variant="blur-up" delay={90} duration={780}>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-sky-100 to-slate-300 bg-clip-text text-transparent">
              {t.title}
            </h2>
          </ScrollReveal>
          <ScrollReveal variant="fade-up" delay={180} duration={760}>
            <p className="text-slate-300/90 text-sm sm:text-base leading-relaxed">
              {t.subtitle}
            </p>
          </ScrollReveal>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: 2-Cols Large */}
          <ScrollReveal variant="slide-left" delay={100} duration={760} className="md:col-span-2 h-full">
            <div className="relative h-full rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950/85 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-xl flex flex-col justify-between group hover:-translate-y-1 hover:border-sky-400/45 hover:shadow-2xl hover:shadow-sky-500/10 transition-all duration-300 overflow-hidden">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-sky-400/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono transition-transform duration-300 group-hover:translate-x-0.5">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{t.card1Badge}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-sky-100 transition-colors duration-300">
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
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 group-hover:translate-x-1 transition-all duration-300"
                >
                  <span>{t.card1Cta}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* Card 2: Process Digitalization & OptiAsset CMMS */}
          <ScrollReveal variant="slide-right" delay={180} duration={760} className="h-full">
            <div className="relative h-full rounded-2xl bg-slate-900/75 border border-white/10 p-6 backdrop-blur-2xl shadow-xl flex flex-col justify-between group hover:-translate-y-1 hover:border-blue-400/45 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 overflow-hidden">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-400/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono transition-transform duration-300 group-hover:translate-x-0.5">
                  <Database className="w-3.5 h-3.5" />
                  <span>{t.card3Badge}</span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-blue-100 transition-colors duration-300">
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
          </ScrollReveal>

          {/* Card 3: Fractional Operations Leadership & Shop Floor Discipline */}
          <ScrollReveal variant="slide-left" delay={240} duration={760} className="h-full">
            <div className="relative h-full rounded-2xl bg-slate-900/75 border border-white/10 p-6 backdrop-blur-2xl shadow-xl flex flex-col justify-between group hover:-translate-y-1 hover:border-emerald-400/45 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 overflow-hidden">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono transition-transform duration-300 group-hover:translate-x-0.5">
                  <Wrench className="w-3.5 h-3.5" />
                  <span>{t.card2Badge}</span>
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-emerald-100 transition-colors duration-300">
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
          </ScrollReveal>

          {/* Card 4: 2-Cols Large (Closed Sprints & ROI) */}
          <ScrollReveal variant="slide-right" delay={300} duration={760} className="md:col-span-2 h-full">
            <div className="relative h-full rounded-2xl bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950/85 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-xl flex flex-col justify-between group hover:-translate-y-1 hover:border-purple-400/45 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 overflow-hidden">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-purple-400/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono transition-transform duration-300 group-hover:translate-x-0.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{t.card4Badge}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-purple-100 transition-colors duration-300">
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
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 group-hover:translate-x-1 transition-all duration-300"
                >
                  <span>{t.card4Cta}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
