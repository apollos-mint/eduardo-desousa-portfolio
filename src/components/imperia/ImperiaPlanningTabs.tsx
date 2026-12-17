'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle,
  ChevronRight,
  ArrowUpRight,
  Layers,
} from 'lucide-react';
import { getImperiaCopy } from '@/data/imperia-locales';
import ScrollReveal from '@/components/ui/ScrollReveal';
import {
  SourcingComparatorWidget,
  OptiAssetTestWidget,
  DowntimeCostCalculatorWidget,
} from './PlanningInteractiveWidgets';

export default function ImperiaPlanningTabs({ lang = 'es' }: { lang?: string }) {
  const t = getImperiaCopy(lang).planning;
  const [activeTab, setActiveTab] = useState(0);
  const [activeAccordion, setActiveAccordion] = useState(0);

  const currentPillar = t.pillars[activeTab] ?? t.pillars[0];

  return (
    <section className="relative w-full max-w-full py-10 sm:py-14 bg-transparent text-white overflow-hidden">
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-56 h-56 sm:w-96 sm:h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-56 h-56 sm:w-96 sm:h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <ScrollReveal variant="blur-up" delay={0} duration={650}>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs font-mono text-slate-300">
              <Layers className="w-3.5 h-3.5 text-sky-400" />
              <span>{t.kicker}</span>
            </div>
          </ScrollReveal>
          <ScrollReveal variant="blur-up" delay={90} duration={720}>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {t.title}
            </h2>
          </ScrollReveal>
          <ScrollReveal variant="fade-up" delay={170} duration={700}>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              {t.subtitle}
            </p>
          </ScrollReveal>
        </div>

        {/* Tab Switcher Bar — Vertical pill stack on mobile (zero horizontal overflow), horizontal pill bar on sm+ */}
        <ScrollReveal variant="scale-up" delay={210} duration={680} className="flex justify-center w-full">
          <div className="flex flex-col sm:inline-flex sm:flex-row w-full sm:w-auto p-1.5 rounded-2xl sm:rounded-full bg-slate-900/90 border border-white/10 backdrop-blur-xl shadow-xl max-w-full gap-1 sm:gap-0">
            {t.pillars.map((pillar, idx) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => {
                  setActiveTab(idx);
                  setActiveAccordion(0);
                }}
                className={`relative w-full sm:w-auto px-4 sm:px-6 py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer flex items-center justify-between sm:justify-center gap-2 text-left sm:whitespace-nowrap ${
                  activeTab === idx
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/25 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{pillar.name}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full shrink-0 ${
                  activeTab === idx ? 'bg-black/30 text-white' : 'bg-slate-800 text-slate-400'
                }`}>
                  {pillar.badge}
                </span>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* 2-Column Split: Accordion (Left) + Interactive Visual Mockup (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
          
          {/* Left Column: 4-Point Accordion */}
          <ScrollReveal variant="slide-left" delay={120} duration={750} className="lg:col-span-5 space-y-3">
            <div className="pb-2">
              <span className="text-xs font-mono uppercase tracking-widest text-sky-400 font-semibold">
                {currentPillar.name}
              </span>
              <p className="text-sm text-slate-300 mt-1">
                {currentPillar.subtitle}
              </p>
            </div>

            <div className="space-y-2.5">
              {currentPillar.features.map((feature, fIdx) => {
                const isOpen = activeAccordion === fIdx;
                return (
                  <div
                    key={fIdx}
                    onClick={() => setActiveAccordion(fIdx)}
                    className={`rounded-xl border transition-all duration-200 cursor-pointer p-4 ${
                      isOpen
                        ? 'bg-slate-900/90 border-sky-500/40 shadow-lg shadow-sky-950/50'
                        : 'bg-slate-900/40 border-white/5 hover:bg-slate-900/70 hover:border-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-mono shrink-0 ${
                          isOpen ? 'bg-sky-500 text-white font-bold' : 'bg-slate-800 text-slate-400'
                        }`}>
                          {fIdx + 1}
                        </span>
                        <h4 className={`text-sm font-semibold transition-colors ${
                          isOpen ? 'text-white' : 'text-slate-300'
                        }`}>
                          {feature.title}
                        </h4>
                      </div>
                      <ChevronRight className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-90 text-sky-400' : 'text-slate-500'
                      }`} />
                    </div>

                    {isOpen && (
                      <p className="mt-3 text-xs text-slate-300 leading-relaxed pl-7 animate-in fade-in duration-200">
                        {feature.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Link to Dedicated Page */}
            <div className="pt-2">
              <Link
                href={`/${lang}${currentPillar.link}`}
                className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 hover:text-sky-300 tracking-tight transition-colors group"
              >
                <span>{t.viewFullDetail}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Right Column: Visual Cockpit & Mockup Card */}
          <ScrollReveal variant="slide-right" delay={200} duration={780} className="lg:col-span-7">
            <div className="rounded-2xl bg-slate-900/80 border border-white/10 backdrop-blur-2xl p-3.5 sm:p-6 shadow-2xl relative overflow-hidden">
              
              {/* Card Header Bar */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400">
                    {currentPillar.name}
                  </span>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-mono font-medium">
                  {t.liveTelemetry}
                </span>
              </div>

              {/* Interactive Widgets per Priority Pillar (1: Sourcing, 2: OptiAsset Test, 3: Downtime Calculator) */}
              <div key={activeTab} className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                {activeTab === 0 && <SourcingComparatorWidget lang={lang} />}
                {activeTab === 1 && <OptiAssetTestWidget lang={lang} />}
                {activeTab === 2 && <DowntimeCostCalculatorWidget lang={lang} />}
              </div>

              {/* Bottom Quick Action */}
              <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> {t.verifiedFooter}
                </span>
                <Link
                  href={`/${lang}/book`}
                  className="text-white hover:text-sky-400 font-semibold underline underline-offset-4"
                >
                  {t.requestAudit}
                </Link>
              </div>

            </div>
          </ScrollReveal>

        </div>

      </div>
    </section>
  );
}
