import React from 'react';
import Link from 'next/link';
import ImperiaHeader from '@/components/imperia/ImperiaHeader';
import ImperiaFooter from '@/components/imperia/ImperiaFooter';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { getImperiaCopy } from '@/data/imperia-locales';
import {
  CheckCircle2,
  ArrowLeft,
  Calendar,
  Clock,
  ShieldCheck,
} from 'lucide-react';

export default async function PricingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang || 'es';
  const sub = getImperiaCopy(lang).subpages;
  const t = sub.pricing;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col font-sans overflow-x-hidden max-w-full">
      <ImperiaHeader currentLang={lang} />

      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12 w-full">
        {/* Breadcrumb */}
        <ScrollReveal variant="fade" delay={0} duration={500} immediate>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Link href={`/${lang}`} className="hover:text-white flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> {sub.homeLabel}
            </Link>
            <span>/</span>
            <span className="text-sky-400">{t.breadcrumb}</span>
          </div>
        </ScrollReveal>

        {/* Hero */}
        <ScrollReveal variant="blur-up" delay={60} duration={700} immediate>
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-white/10 text-xs font-mono text-slate-300">
              <Clock className="w-3.5 h-3.5 text-sky-400" />
              <span>{t.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
              {t.title}
            </h1>
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
              {t.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {t.tiers.map((tier, idx) => (
            <ScrollReveal key={idx} variant="scale-up" delay={90 + idx * 90} duration={700} immediate={idx === 0} className="h-full">
              <div
                className={`h-full rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-all backdrop-blur-2xl ${
                  tier.highlight
                    ? 'bg-gradient-to-b from-slate-900 via-slate-900/90 to-sky-950/40 border-2 border-sky-500 shadow-2xl shadow-sky-950/60'
                    : 'bg-slate-900/60 border border-white/10 hover:border-white/20'
                }`}
              >
                <div className="space-y-4">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-sky-400">
                    {tier.badge}
                  </div>

                  <h2 className="text-xl font-bold text-white">
                    {tier.name}
                  </h2>

                  <div className="pt-2">
                    <div className="text-3xl font-extrabold text-white font-mono">
                      {tier.price}
                    </div>
                    <div className="text-xs text-slate-400 mt-1">
                      {tier.frequency}
                    </div>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-white/10">
                    {tier.description}
                  </p>

                  <ul className="space-y-2 text-xs text-slate-300 pt-2">
                    {tier.deliverables.map((d, dIdx) => (
                      <li key={dIdx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-8">
                  <Link
                    href={`/${lang}/book`}
                    className={`w-full py-3 rounded-full font-semibold text-xs tracking-tight transition-all flex items-center justify-center gap-1.5 shadow-md ${
                      tier.highlight
                        ? 'bg-white text-slate-950 hover:bg-slate-200'
                        : 'bg-slate-800 hover:bg-slate-700 text-white border border-white/10'
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5 text-blue-600" />
                    <span>{tier.cta}</span>
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* NDA & Payment Guarantee */}
        <ScrollReveal variant="fade-up" delay={80} duration={680}>
          <div className="p-6 rounded-2xl bg-slate-900/60 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-300">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <strong className="text-white block">{t.guaranteeTitle}</strong>
              <span>{t.guaranteeDesc}</span>
            </div>
          </div>
          <div className="text-emerald-400 font-mono shrink-0">
            {t.guaranteeBadge}
          </div>
        </div>
        </ScrollReveal>
      </main>

      <ImperiaFooter lang={lang} />
    </div>
  );
}
