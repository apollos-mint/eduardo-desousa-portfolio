import React from 'react';
import Link from 'next/link';
import ImperiaHeader from '@/components/imperia/ImperiaHeader';
import ImperiaFooter from '@/components/imperia/ImperiaFooter';
import HomeHeroPrompt from '@/components/imperia/HomeHeroPrompt';
import { getImperiaCopy } from '@/data/imperia-locales';
import { Sparkles, ArrowLeft } from 'lucide-react';

export default async function CopilotDedicatedPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang || 'es';
  const sub = getImperiaCopy(lang).subpages;
  const t = sub.copilot;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col font-sans">
      <ImperiaHeader currentLang={lang} />

      <main className="flex-1 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-12 w-full">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
          <Link href={`/${lang}`} className="hover:text-white flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" /> {sub.homeLabel}
          </Link>
          <span>/</span>
          <span className="text-sky-400">{t.breadcrumb}</span>
        </div>

        {/* Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            {t.title}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Interactive Prompt Widget */}
        <div className="py-2">
          <HomeHeroPrompt lang={lang} />
        </div>

        {/* Execution Pillars Covered */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
          {sub.principal.pillars.map((pillar) => (
            <div key={pillar.title} className="p-5 rounded-xl bg-slate-900/60 border border-white/5 space-y-2">
              <div className="text-sky-400 text-xs font-mono font-semibold">
                {pillar.badge}
              </div>
              <h3 className="text-sm font-bold text-white">{pillar.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </main>

      <ImperiaFooter lang={lang} />
    </div>
  );
}
