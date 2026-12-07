'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Send,
  CheckCircle2,
  TrendingDown,
  ShieldCheck,
  Calendar,
  RotateCcw,
  ArrowRight,
  Ship,
  Search,
  Settings,
} from 'lucide-react';
import { getImperiaCopy } from '@/data/imperia-locales';

interface TriageResult {
  category: string;
  headline: string;
  phase1: string;
  phase2: string;
  phase3: string;
  roiEstimate: string;
  recommendedEngagement: string;
}

const PRESET_ICONS = [Ship, Search, Settings];

const SOURCING_KEYWORDS = [
  'china', 'india', 'ningbo', 'qingdao', 'cost', 'compra', 'proveedor', 'sourcing',
  'beschaffung', 'kosten', 'lieferant', 'einkauf', 'fournisseur', 'achat', 'coût',
  'inkoop', 'leverancier', 'besparing', 'fornecedor', 'compras', 'bom', 'fcl', 'taric',
];

const CMMS_KEYWORDS = [
  'cmms', 'mantenimiento', 'parada', 'software', 'maintenance', 'downtime', 'excel',
  'wartung', 'stillstand', 'instandhaltung', 'panne', 'onderhoud', 'stilstand',
  'manutenção', 'planilha', 'erp', 'isah', 'optiasset', 'postgresql', 'mssql',
];

export default function HomeHeroPrompt({ lang = 'es' }: { lang?: string }) {
  const t = getImperiaCopy(lang).prompt;
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<TriageResult | null>(null);

  const handleSelectPreset = (preset: (typeof t.presets)[number]) => {
    setInput(preset.query);
    runTriage(preset.result);
  };

  const runTriage = (customResult?: TriageResult) => {
    if (!input.trim() && !customResult) return;
    setIsLoading(true);
    setResult(null);

    setTimeout(() => {
      if (customResult) {
        setResult(customResult);
      } else {
        const lower = input.toLowerCase();
        if (SOURCING_KEYWORDS.some((kw) => lower.includes(kw))) {
          setResult(t.presets[0].result);
        } else if (CMMS_KEYWORDS.some((kw) => lower.includes(kw))) {
          setResult(t.presets[2].result);
        } else {
          setResult(t.presets[1].result);
        }
      }
      setIsLoading(false);
    }, 650);
  };

  const handleReset = () => {
    setResult(null);
    setInput('');
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Outer Glow Container */}
      <div className="relative rounded-2xl p-[1px] bg-gradient-to-b from-sky-400/40 via-blue-500/20 to-slate-800/80 shadow-[0_0_50px_-10px_rgba(2,132,199,0.3)]">
        <div className="rounded-[15px] bg-slate-950/85 backdrop-blur-2xl p-4 sm:p-6 border border-white/10">
          
          {/* Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-white/10 text-xs">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-mono uppercase tracking-wider text-slate-300 font-medium">
                {t.triageTitle}
              </span>
            </div>
            
            <div className="flex items-center gap-2 text-slate-400">
              <span className="hidden sm:inline">{t.techLabel}</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-slate-300 font-mono">
                <Sparkles className="w-3 h-3 text-sky-400" /> OptiAsset AI Triage
              </span>
            </div>
          </div>

          {!result ? (
            /* Input View */
            <div className="space-y-4">
              <div className="relative">
                <textarea
                  rows={2}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      runTriage();
                    }
                  }}
                  placeholder={t.placeholder}
                  className="w-full bg-slate-900/60 text-white placeholder-slate-400 text-sm sm:text-base rounded-xl px-4 py-3 border border-white/10 focus:outline-none focus:ring-2 focus:ring-sky-500/50 focus:border-sky-500 transition-all resize-none shadow-inner"
                />
              </div>

              {/* Suggestions Chips & Send Button */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="text-xs text-slate-400 mr-1 hidden sm:inline">{t.examplesLabel}</span>
                  {t.presets.map((preset, idx) => {
                    const Icon = PRESET_ICONS[idx % PRESET_ICONS.length];
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSelectPreset(preset)}
                        className="text-xs px-2.5 py-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/60 hover:border-sky-500/50 transition-all text-left flex items-center gap-1.5 cursor-pointer"
                      >
                        <Icon className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                        <span>{preset.label}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  disabled={isLoading || !input.trim()}
                  onClick={() => runTriage()}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-medium text-sm transition-all shadow-lg shadow-sky-500/25 disabled:opacity-40 disabled:pointer-events-none cursor-pointer shrink-0"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>{t.analyzingBtn}</span>
                    </>
                  ) : (
                    <>
                      <span>{t.analyzeBtn}</span>
                      <Send className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          ) : (
            /* Results View */
            <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300 text-left">
              {/* Category & Headline */}
              <div className="flex flex-wrap items-center justify-between gap-2 bg-sky-950/40 border border-sky-500/20 rounded-xl p-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-300 text-xs font-mono font-medium">
                    {result.category}
                  </span>
                  <h4 className="text-white font-semibold text-sm sm:text-base">
                    {result.headline}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-900/60 hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" /> {t.newQueryBtn}
                </button>
              </div>

              {/* 3 Structured Phases */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-sky-400 text-xs font-mono font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> {t.phase1Title}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {result.phase1}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-mono font-medium">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> {t.phase2Title}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {result.phase2}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-white/5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-blue-400 text-xs font-mono font-medium">
                    <TrendingDown className="w-3.5 h-3.5 text-blue-400" /> {t.phase3Title}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {result.phase3}
                  </p>
                </div>
              </div>

              {/* Bottom ROI & Direct Action */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-white/10">
                <div className="text-xs text-slate-300 flex items-center gap-2">
                  <span className="text-emerald-400 font-semibold">{t.projectionLabel}</span>
                  <span>{result.roiEstimate}</span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <Link
                    href={`/${lang}/book`}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white text-slate-950 font-semibold text-xs hover:bg-slate-200 transition-all shadow-md"
                  >
                    <Calendar className="w-3.5 h-3.5 text-blue-600" />
                    <span>{t.bookReviewBtn}</span>
                  </Link>

                  <Link
                    href={`/${lang}/copilot`}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 transition-colors text-xs"
                    title={t.fullCopilotBtn}
                  >
                    <span>{t.fullCopilotBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
