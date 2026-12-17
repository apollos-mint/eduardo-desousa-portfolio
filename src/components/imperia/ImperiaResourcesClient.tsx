'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  CheckSquare,
  Download,
  TrendingDown,
  Ship,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  X,
  BookOpen,
} from 'lucide-react';
import { getImperiaCopy } from '@/data/imperia-locales';
import ScrollReveal from '@/components/ui/ScrollReveal';

type ResourceTab = 'all' | 'calculators' | 'guides' | 'templates';

const NUMBER_LOCALES: Record<string, string> = {
  es: 'es-ES',
  en: 'en-US',
  de: 'de-DE',
  fr: 'fr-FR',
  nl: 'nl-NL',
  pt: 'pt-PT',
};

export default function ImperiaResourcesClient({ lang = 'es' }: { lang?: string }) {
  const t = getImperiaCopy(lang).resources;
  const numLocale = NUMBER_LOCALES[lang] || 'es-ES';

  const [activeTab, setActiveTab] = useState<ResourceTab>('all');
  const [openGuideId, setOpenGuideId] = useState<string | null>(null);

  // Calculator 1: BOM Sourcing Simulator
  const [annualSpend, setAnnualSpend] = useState<number>(350000);
  const [brokerMarkupPct, setBrokerMarkupPct] = useState<number>(52);
  const directSavings = Math.round(annualSpend * (brokerMarkupPct / 100));
  const newDirectCost = annualSpend - directSavings;
  const deposit30 = Math.round(newDirectCost * 0.3);
  const release70 = newDirectCost - deposit30;

  // Calculator 2: FCL 40ft HC Volume Optimizer
  const [palletCount, setPalletCount] = useState<number>(22);
  const [palletHeightCm, setPalletHeightCm] = useState<number>(115);
  const volumePerPalletM3 = 1.2 * 0.8 * (palletHeightCm / 100);
  const totalCargoM3 = +(palletCount * volumePerPalletM3).toFixed(1);
  const hcCapacityM3 = 68.0; // Effective usable inside 76m3 40ft HC
  const fillPct = Math.min(100, Math.round((totalCargoM3 / hcCapacityM3) * 100));

  // Interactive Checklist state seeded per guide items (preserve user toggles by id)
  const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    t.checklistItems.forEach((item) => {
      initial[item.id] = item.checked;
    });
    return initial;
  });

  const toggleCheck = (id: string) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const checkedCount = t.checklistItems.filter((item) => Boolean(checkedMap[item.id])).length;
  const activeGuide = t.guides.find((g) => g.id === openGuideId) || null;

  return (
    <div className="space-y-12">
      {/* Filter Pills */}
      <ScrollReveal variant="fade-up" delay={100} duration={560} immediate>
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
          {t.tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                activeTab === tab.key
                  ? 'bg-white text-slate-950 font-semibold shadow-md'
                  : 'bg-slate-900/70 text-slate-300 hover:bg-slate-800 border border-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </ScrollReveal>

      {/* SECTION 1: INTERACTIVE TOOLS & CALCULATORS */}
      {(activeTab === 'all' || activeTab === 'calculators') && (
        <section className="space-y-6">
          <ScrollReveal variant="fade-up" delay={40} duration={640} immediate>
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
                  {t.toolsKicker}
                </span>
                <h2 className="text-2xl font-bold text-white mt-1">
                  {t.toolsTitle}
                </h2>
              </div>
              <Link
                href={`/${lang}/copilot`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 hover:bg-sky-500/20 text-xs font-medium transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.toolsCopilotBtn}</span>
              </Link>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Tool 1: BOM Disintermediation & 30/70 Contract Calculator */}
            <ScrollReveal key={`${activeTab}-calc1`} variant="scale-up" delay={60} duration={680} immediate={activeTab === 'calculators'} className="h-full">
            <div className="h-full p-6 sm:p-7 rounded-3xl bg-slate-900/60 border border-white/10 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
                    <TrendingDown className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {t.bomCalc.title}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {t.bomCalc.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300">{t.bomCalc.spendLabel}</span>
                    <span className="font-mono font-bold text-white">€{annualSpend.toLocaleString(numLocale)}</span>
                  </div>
                  <input
                    type="range"
                    min={50000}
                    max={2500000}
                    step={25000}
                    value={annualSpend}
                    onChange={(e) => setAnnualSpend(Number(e.target.value))}
                    className="w-full accent-sky-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300">{t.bomCalc.markupLabel}</span>
                    <span className="font-mono font-bold text-emerald-400">-{brokerMarkupPct}%</span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={75}
                    step={1}
                    value={brokerMarkupPct}
                    onChange={(e) => setBrokerMarkupPct(Number(e.target.value))}
                    className="w-full accent-emerald-400 cursor-pointer"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="p-3 rounded-2xl bg-slate-950/70 border border-white/5">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">{t.bomCalc.savingsLabel}</div>
                  <div className="text-lg font-bold font-mono text-emerald-400 mt-1">
                    €{directSavings.toLocaleString(numLocale)}
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-slate-950/70 border border-white/5">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">{t.bomCalc.depositLabel}</div>
                  <div className="text-lg font-bold font-mono text-sky-400 mt-1">
                    €{deposit30.toLocaleString(numLocale)}
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-slate-950/70 border border-white/5">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">{t.bomCalc.releaseLabel}</div>
                  <div className="text-lg font-bold font-mono text-white mt-1">
                    €{release70.toLocaleString(numLocale)}
                  </div>
                </div>
              </div>
            </div>
            </ScrollReveal>

            {/* Tool 2: FCL 40ft HC Container Load Optimizer */}
            <ScrollReveal key={`${activeTab}-calc2`} variant="scale-up" delay={140} duration={680} immediate={activeTab === 'calculators'} className="h-full">
            <div className="h-full p-6 sm:p-7 rounded-3xl bg-slate-900/60 border border-white/10 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-sky-500/15 text-sky-400 border border-sky-500/20">
                    <Ship className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">
                      {t.fclCalc.title}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {t.fclCalc.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300">{t.fclCalc.palletsLabel}</span>
                    <span className="font-mono font-bold text-white">{palletCount} {t.fclCalc.unitsUnit}</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={48}
                    step={1}
                    value={palletCount}
                    onChange={(e) => setPalletCount(Number(e.target.value))}
                    className="w-full accent-sky-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300">{t.fclCalc.heightLabel}</span>
                    <span className="font-mono font-bold text-sky-400">{palletHeightCm} cm</span>
                  </div>
                  <input
                    type="range"
                    min={80}
                    max={235}
                    step={5}
                    value={palletHeightCm}
                    onChange={(e) => setPalletHeightCm(Number(e.target.value))}
                    className="w-full accent-sky-400 cursor-pointer"
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/70 border border-white/5 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-mono">
                    {t.fclCalc.volumePrefix} <strong className="text-white">{totalCargoM3} m³</strong> / 68.0 {t.fclCalc.capacitySuffix}
                  </span>
                  <span
                    className={`font-mono font-bold ${
                      fillPct >= 88 ? 'text-emerald-400' : 'text-amber-400'
                    }`}
                  >
                    {fillPct}{t.fclCalc.fillSuffix}
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      fillPct >= 88 ? 'bg-emerald-500' : 'bg-sky-500'
                    }`}
                    style={{ width: `${fillPct}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400">
                  {fillPct >= 92 ? t.fclCalc.goodMsg : t.fclCalc.lowMsg}
                </p>
              </div>
            </div>
            </ScrollReveal>
          </div>
        </section>
      )}

      {/* SECTION 2: GUIDES & PLAYBOOKS */}
      {(activeTab === 'all' || activeTab === 'guides') && (
        <section className="space-y-6">
          <ScrollReveal variant="fade-up" delay={40} duration={640} immediate={activeTab === 'guides'}>
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                {t.guidesKicker}
              </span>
              <h2 className="text-2xl font-bold text-white mt-1">
                {t.guidesTitle}
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {t.guides.map((guide, gIdx) => (
              <ScrollReveal
                key={`${activeTab}-${guide.id}`}
                variant="scale-up"
                delay={60 + gIdx * 80}
                duration={680}
                immediate={activeTab === 'guides'}
                className="h-full"
              >
              <div
                className="h-full p-6 rounded-3xl bg-slate-900/60 border border-white/10 hover:border-sky-500/40 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-300 border border-sky-500/20">
                      {guide.tag}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">{guide.readTime}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white leading-snug">{guide.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{guide.summary}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setOpenGuideId(guide.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 cursor-pointer pt-2"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>{t.readGuideBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              </ScrollReveal>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 3: INTERACTIVE CHECKLIST & DOWNLOADABLES */}
      {(activeTab === 'all' || activeTab === 'templates') && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Interactive PSI/CLI Checklist */}
          <ScrollReveal variant="fade-up" delay={60} duration={680} immediate={activeTab === 'templates'} className="lg:col-span-7">
          <div className="h-full p-6 sm:p-8 rounded-3xl bg-slate-900/60 border border-white/10 space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2.5">
                <CheckSquare className="w-5 h-5 text-emerald-400" />
                <h3 className="text-lg font-bold text-white">
                  {t.checklistTitle}
                </h3>
              </div>
              <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                {checkedCount}/{t.checklistItems.length} {t.verifiedSuffix}
              </span>
            </div>

            <div className="space-y-2.5">
              {t.checklistItems.map((item) => {
                const isChecked = Boolean(checkedMap[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleCheck(item.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
                      isChecked
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-white'
                        : 'bg-slate-950/60 border-white/10 text-slate-300 hover:border-white/20'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        isChecked ? 'text-emerald-400' : 'text-slate-600'
                      }`}
                    />
                    <span className="text-xs leading-relaxed">{item.text}</span>
                  </button>
                );
              })}
            </div>
          </div>
          </ScrollReveal>

          {/* Executive Dossiers & Downloads */}
          <ScrollReveal variant="scale-up" delay={140} duration={700} immediate={activeTab === 'templates'} className="lg:col-span-5">
          <div className="h-full p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-900 to-blue-950/30 border border-white/10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-sky-400">
                <FileText className="w-4 h-4" /> {t.dossiersBadge}
              </div>
              <h3 className="text-lg font-bold text-white">
                {t.dossiersTitle}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t.dossiersDesc}
              </p>

              <div className="space-y-2.5 pt-1">
                {t.dossierLinks.map((d, idx) => (
                  <a
                    key={d.href}
                    href={d.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-slate-950/70 border border-white/10 hover:border-sky-500/40 text-xs text-white transition-colors"
                  >
                    <span>{d.label}</span>
                    <Download className={`w-4 h-4 ${idx === 0 ? 'text-sky-400' : 'text-emerald-400'}`} />
                  </a>
                ))}
              </div>
            </div>

            <Link
              href={`/${lang}/book`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-slate-950 font-bold text-xs hover:bg-slate-200 transition-all shadow-lg"
            >
              <span>{t.requestCustomBtn}</span>
              <ArrowRight className="w-4 h-4 text-blue-600" />
            </Link>
          </div>
          </ScrollReveal>
        </section>
      )}

      {/* Modal Reader for Guides */}
      {activeGuide && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="max-w-2xl w-full rounded-3xl bg-slate-900 border border-white/15 p-6 sm:p-8 shadow-2xl space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-[10px] font-mono text-sky-400 uppercase tracking-widest">
                  {activeGuide.tag}
                </span>
                <h3 className="text-xl font-bold text-white mt-1">{activeGuide.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpenGuideId(null)}
                className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">{activeGuide.summary}</p>
            <div className="space-y-2.5 pt-2">
              {activeGuide.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-950/70 border border-white/5 text-xs text-slate-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 flex justify-end gap-3">
              <Link
                href={`/${lang}/book`}
                className="px-5 py-2.5 rounded-full bg-white text-slate-950 font-bold text-xs hover:bg-slate-200"
              >
                {t.applyProtocolBtn}
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
