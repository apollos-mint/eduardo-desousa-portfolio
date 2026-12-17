import React from 'react';
import Link from 'next/link';
import ImperiaHeader from '@/components/imperia/ImperiaHeader';
import ImperiaFooter from '@/components/imperia/ImperiaFooter';
import ImperiaResourcesClient from '@/components/imperia/ImperiaResourcesClient';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { getImperiaCopy } from '@/data/imperia-locales';
import { ArrowLeft, Wrench } from 'lucide-react';

export default async function ResourcesPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang || 'es';
  const t = getImperiaCopy(lang).resources;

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
        <ScrollReveal variant="blur-up" delay={60} duration={700} immediate>
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
              <Wrench className="w-3.5 h-3.5" />
              <span>{t.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {t.title}
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {t.subtitle}
            </p>
          </div>
        </ScrollReveal>

        <ImperiaResourcesClient lang={lang} />
      </main>

      <ImperiaFooter lang={lang} />
    </div>
  );
}
