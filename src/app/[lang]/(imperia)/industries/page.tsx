import React from 'react';
import Link from 'next/link';
import ImperiaHeader from '@/components/imperia/ImperiaHeader';
import ImperiaFooter from '@/components/imperia/ImperiaFooter';
import ImperiaIndustriesClient from '@/components/imperia/ImperiaIndustriesClient';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { getImperiaCopy } from '@/data/imperia-locales';
import { ArrowLeft, Factory, Sparkles } from 'lucide-react';

export default async function IndustriesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang || 'es';
  const t = getImperiaCopy(lang).industries;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col font-sans overflow-x-hidden max-w-full">
      <ImperiaHeader currentLang={lang} />

      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-10 w-full">
        {/* Breadcrumb */}
        <ScrollReveal variant="fade" delay={0} duration={500} immediate>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Link href={`/${lang}`} className="hover:text-white flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> {t.homeLabel}
            </Link>
            <span>/</span>
            <span className="text-sky-400">{t.breadcrumb}</span>
          </div>
        </ScrollReveal>

        {/* Hero Banner */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <ScrollReveal variant="blur-up" delay={60} duration={700} immediate className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono">
              <Factory className="w-3.5 h-3.5" />
              <span>{t.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {t.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {t.subtitle}
            </p>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={140} duration={650} immediate>
            <Link
              href={`/${lang}/copilot`}
              className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/30 text-xs font-semibold transition-all"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t.copilotCta}</span>
            </Link>
          </ScrollReveal>
        </div>

        <ImperiaIndustriesClient lang={lang} />
      </main>

      <ImperiaFooter lang={lang} />
    </div>
  );
}
