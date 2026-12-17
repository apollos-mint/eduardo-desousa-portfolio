import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ImperiaHeader from '@/components/imperia/ImperiaHeader';
import ImperiaFooter from '@/components/imperia/ImperiaFooter';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { getImperiaCopy } from '@/data/imperia-locales';
import {
  UserCheck,
  CheckCircle2,
  ArrowLeft,
  Calendar,
} from 'lucide-react';

export default async function PrincipalProfilePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang || 'es';
  const copy = getImperiaCopy(lang);
  const sub = copy.subpages;
  const t = sub.principal;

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
            <span className="text-sky-400">{t.breadcrumb}</span>
          </div>
        </ScrollReveal>

        {/* Profile Header Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Photo Column */}
          <ScrollReveal variant="scale-up" delay={50} duration={720} immediate className="md:col-span-4 flex justify-center">
            <div className="relative w-64 h-80 rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-slate-900">
              <Image
                src="/images/eduardo-hero.jpg"
                alt="Eduardo de Sousa"
                fill
                className="object-cover object-top"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 p-2 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-center">
                <span className="text-xs font-mono text-emerald-400 font-medium">
                  {t.availBadge}
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Bio Column */}
          <ScrollReveal variant="slide-right" delay={120} duration={720} immediate className="md:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono">
              <UserCheck className="w-3.5 h-3.5" />
              <span>{t.badge}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Eduardo de Sousa
            </h1>

            <p className="text-sm font-mono text-slate-400">
              {copy.about.dockBadgeRole}
            </p>

            <p className="text-sm text-slate-300 leading-relaxed">
              {t.bio}
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href={`/${lang}/book`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-slate-950 font-semibold text-xs hover:bg-slate-200 transition-all shadow-md"
              >
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                <span>{sub.bookCallBtn}</span>
              </Link>

              <a
                href="https://linkedin.com/in/eduardodesousaops"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 text-xs font-medium transition-colors"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Three Execution Pillars */}
        <div className="space-y-4">
          <ScrollReveal variant="blur-up" delay={0} duration={650}>
            <h2 className="text-xl font-bold text-white">
              {t.pillarsTitle}
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.pillars.map((pillar, idx) => (
              <ScrollReveal key={pillar.title} variant="scale-up" delay={idx * 90} duration={680} className="h-full">
                <div className="h-full p-6 rounded-2xl bg-slate-900/60 border border-white/10 space-y-2 hover:border-sky-500/30 transition-colors">
                  <div className="text-[11px] font-mono text-sky-400 font-semibold">{pillar.badge}</div>
                  <h3 className="text-base font-bold text-white">{pillar.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{pillar.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Official Credentials Grid */}
        <div className="space-y-4">
          <ScrollReveal variant="blur-up" delay={0} duration={650}>
            <h2 className="text-xl font-bold text-white">
              {t.credsTitle}
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            {t.creds.map((cred, idx) => (
              <ScrollReveal key={cred} variant="fade-up" delay={Math.min(idx * 60, 240)} duration={640}>
                <div className="p-4 rounded-xl bg-slate-900/80 border border-white/5 flex items-center gap-2.5 text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{cred}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </main>

      <ImperiaFooter lang={lang} />
    </div>
  );
}
