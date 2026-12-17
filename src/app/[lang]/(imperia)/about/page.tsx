import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ImperiaHeader from '@/components/imperia/ImperiaHeader';
import ImperiaFooter from '@/components/imperia/ImperiaFooter';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { getImperiaCopy } from '@/data/imperia-locales';
import {
  ArrowLeft,
  Award,
  Calendar,
  CheckCircle2,
  MapPin,
  Target,
} from 'lucide-react';

export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang || 'es';
  const copy = getImperiaCopy(lang).about;

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col font-sans overflow-x-hidden max-w-full">
      <ImperiaHeader currentLang={lang} />

      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-12 w-full">
        {/* Breadcrumb */}
        <ScrollReveal variant="fade" delay={0} duration={500} immediate>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Link href={`/${lang}`} className="hover:text-white flex items-center gap-1">
              <ArrowLeft className="w-3.5 h-3.5" /> {copy.homeLabel}
            </Link>
            <span>/</span>
            <span className="text-sky-400">{copy.breadcrumb}</span>
          </div>
        </ScrollReveal>

        {/* Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <ScrollReveal variant="slide-left" delay={60} duration={700} immediate className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono">
              <Target className="w-3.5 h-3.5" />
              <span>{copy.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {copy.headline}
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              {copy.lead}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href={`/${lang}/book`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 hover:bg-slate-200 font-semibold text-sm transition-all shadow-lg"
              >
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>{copy.ctaBook}</span>
              </Link>
              <Link
                href={`/${lang}/principal`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white border border-white/10 font-medium text-sm transition-all"
              >
                <span>{copy.ctaPrincipal}</span>
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="scale-up" delay={140} duration={760} immediate className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-slate-900/80 shadow-2xl aspect-[4/3]">
              <Image
                src="/images/eduardo-dock-sourcing-v2.jpg"
                alt="Eduardo de Sousa — Industrial Operations & Direct Sourcing"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-white/10 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-white">Eduardo de Sousa</div>
                  <div className="text-[11px] font-mono text-sky-400">{copy.dockBadgeRole}</div>
                </div>
                <div className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-[10px] font-mono text-emerald-400">
                  LSSBB · DMAIC
                </div>
              </div>
            </div>
          </ScrollReveal>
        </section>

        {/* Story & Thesis */}
        <ScrollReveal variant="fade-up" delay={60} duration={700}>
          <section className="rounded-3xl bg-slate-900/50 border border-white/10 p-6 sm:p-10 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {copy.originTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-slate-300 leading-relaxed">
              <p>{copy.originP1}</p>
              <p>{copy.originP2}</p>
              <p>{copy.originP3}</p>
            </div>
          </section>
        </ScrollReveal>

        {/* 4 Principles Grid */}
        <section className="space-y-6">
          <ScrollReveal variant="blur-up" delay={0} duration={650}>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              {copy.valuesTitle}
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {copy.values.map((v, i) => (
              <ScrollReveal key={v.title} variant="scale-up" delay={i * 80} duration={680} className="h-full">
                <div
                  className="h-full p-6 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-sky-500/30 transition-colors space-y-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 font-mono text-xs font-bold">
                    0{i + 1}
                  </div>
                  <h3 className="text-base font-bold text-white">{v.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{v.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Verified Timeline */}
        <section className="space-y-6">
          <ScrollReveal variant="fade-up" delay={0} duration={650}>
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {copy.timelineTitle}
              </h2>
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> {copy.timelineVerified}
              </span>
            </div>
          </ScrollReveal>

          <div className="space-y-4">
            {copy.milestones.map((m, idx) => (
              <ScrollReveal key={m.period} variant="fade-up" delay={Math.min(idx * 70, 280)} duration={680}>
                <div
                  className="p-6 rounded-2xl bg-slate-900/50 border border-white/10 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
                >
                  <div className="md:col-span-3 space-y-1">
                    <div className="text-xs font-mono text-sky-400 font-bold">{m.period}</div>
                    <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-500 shrink-0" />
                      <span>{m.loc}</span>
                    </div>
                  </div>
                  <div className="md:col-span-9 space-y-1.5">
                    <h3 className="text-base font-bold text-white">{m.role}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{m.detail}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Credentials Ribbon */}
        <ScrollReveal variant="scale-up" delay={60} duration={700}>
          <section className="rounded-3xl bg-gradient-to-br from-slate-900 to-sky-950/30 border border-sky-500/20 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <Award className="w-4 h-4" /> {copy.credentialsTitle}
              </div>
              <p className="text-sm text-slate-300">
                {copy.credentialsText}
              </p>
            </div>
            <Link
              href={`/${lang}/book`}
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 font-bold text-xs hover:bg-slate-200 transition-all shadow-lg"
            >
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>{copy.ctaBook}</span>
            </Link>
          </section>
        </ScrollReveal>
      </main>

      <ImperiaFooter lang={lang} />
    </div>
  );
}
