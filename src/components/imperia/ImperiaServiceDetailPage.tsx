import React from 'react';
import Link from 'next/link';
import ImperiaHeader from './ImperiaHeader';
import ImperiaFooter from './ImperiaFooter';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { getImperiaCopy } from '@/data/imperia-locales';
import {
  Globe,
  ShieldCheck,
  Cpu,
  CheckCircle2,
  ArrowLeft,
  Calendar,
  DollarSign,
  FileCheck,
  Ship,
  Award,
  RotateCcw,
  Wrench,
  Layers,
  Database,
  Tablet,
  Settings,
} from 'lucide-react';

export type ServiceKey = 'sourcing' | 'quality' | 'systems';

const SERVICE_THEME = {
  sourcing: {
    HeroIcon: Globe,
    cardIcons: [DollarSign, ShieldCheck, FileCheck, Ship],
    accentText: 'text-sky-400',
    badgeClass: 'bg-sky-500/10 border-sky-500/20 text-sky-400',
    proofClass: 'from-slate-900/90 to-sky-950/40 border-sky-500/30',
    cardAccent: ['text-sky-400', 'text-emerald-400', 'text-purple-400', 'text-blue-400'],
  },
  quality: {
    HeroIcon: ShieldCheck,
    cardIcons: [Award, RotateCcw, Wrench, Layers],
    accentText: 'text-emerald-400',
    badgeClass: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
    proofClass: 'from-slate-900/90 to-emerald-950/40 border-emerald-500/30',
    cardAccent: ['text-emerald-400', 'text-sky-400', 'text-purple-400', 'text-blue-400'],
  },
  systems: {
    HeroIcon: Cpu,
    cardIcons: [Database, Tablet, Settings, ShieldCheck],
    accentText: 'text-blue-400',
    badgeClass: 'bg-blue-500/10 border-blue-500/20 text-blue-400',
    proofClass: 'from-slate-900/90 to-blue-950/40 border-blue-500/30',
    cardAccent: ['text-blue-400', 'text-sky-400', 'text-purple-400', 'text-emerald-400'],
  },
} as const;

export default function ImperiaServiceDetailPage({
  lang,
  serviceKey,
}: {
  lang: string;
  serviceKey: ServiceKey;
}) {
  const copy = getImperiaCopy(lang);
  const sub = copy.subpages;
  const page = sub.servicePages[serviceKey];
  const theme = SERVICE_THEME[serviceKey];
  const HeroIcon = theme.HeroIcon;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col font-sans overflow-x-hidden max-w-full">
      <ImperiaHeader currentLang={lang} />

      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12 w-full">
        {/* Breadcrumb */}
        <ScrollReveal variant="fade" delay={0} duration={500} immediate>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Link href={`/${lang}`} className="hover:text-white flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> {sub.homeLabel}
            </Link>
            <span>/</span>
            <span>{sub.servicesLabel}</span>
            <span>/</span>
            <span className={theme.accentText}>{page.title}</span>
          </div>
        </ScrollReveal>

        {/* Hero Banner */}
        <ScrollReveal variant="blur-up" delay={60} duration={700} immediate>
          <div className="space-y-4">
            <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-mono ${theme.badgeClass}`}>
              <HeroIcon className="w-3.5 h-3.5" />
              <span>{page.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {page.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
              {page.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* 4 Technical Deep-Dives */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {page.cards.map((card, idx) => {
            const CardIcon = theme.cardIcons[idx % theme.cardIcons.length];
            const accent = theme.cardAccent[idx % theme.cardAccent.length];
            return (
              <ScrollReveal key={card.label} variant="scale-up" delay={80 + idx * 80} duration={680} immediate={idx < 2} className="h-full">
                <div className="h-full p-6 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-sky-500/30 transition-colors space-y-3">
                  <div className={`flex items-center gap-2 font-mono text-xs font-semibold ${accent}`}>
                    <CardIcon className="w-4 h-4 shrink-0" /> {card.label}
                  </div>
                  <h2 className="text-lg font-bold text-white">
                    {card.title}
                  </h2>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Track Record & Proof Card */}
        <ScrollReveal variant="fade-up" delay={60} duration={700}>
          <div className={`rounded-2xl bg-gradient-to-br border p-6 sm:p-8 space-y-4 ${theme.proofClass}`}>
            <div className={`flex items-center gap-2 text-xs font-mono font-bold ${theme.accentText}`}>
              <CheckCircle2 className="w-4 h-4" /> {page.proofBadge}
            </div>
            <h3 className="text-xl font-bold text-white">
              {page.proofTitle}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {page.proofDesc}
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-slate-400">
              {page.proofTags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* CTA Banner */}
        <ScrollReveal variant="scale-up" delay={80} duration={700}>
          <div className="rounded-2xl bg-slate-900 border border-white/10 p-8 text-center space-y-4">
            <h3 className="text-2xl font-bold text-white">
              {page.ctaTitle}
            </h3>
            <p className="text-sm text-slate-400 max-w-xl mx-auto">
              {page.ctaDesc}
            </p>
            <div className="pt-2">
              <Link
                href={`/${lang}/book`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 font-semibold text-sm hover:bg-slate-200 transition-all shadow-lg"
              >
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>{page.ctaBtn}</span>
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </main>

      <ImperiaFooter lang={lang} />
    </div>
  );
}
