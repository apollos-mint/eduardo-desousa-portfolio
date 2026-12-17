'use client';

import React from 'react';
import Link from 'next/link';
import { Shield, Mail, Calendar } from 'lucide-react';
import { getImperiaCopy } from '@/data/imperia-locales';
import DeSousaOpsLogo from '@/components/ui/DeSousaOpsLogo';
import ScrollReveal from '@/components/ui/ScrollReveal';

export default function ImperiaFooter({ lang = 'es' }: { lang?: string }) {
  const copy = getImperiaCopy(lang);
  const t = copy.footer;

  return (
    <footer className="relative w-full max-w-full bg-gradient-to-b from-transparent via-[#020305] to-black text-white pt-12 sm:pt-14 pb-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-9 relative z-10">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <ScrollReveal variant="fade-up" delay={0} duration={700} className="space-y-4 md:col-span-1">
            <Link href={`/${lang}`} className="inline-flex group">
              <DeSousaOpsLogo variant="dark" subtitle={copy.header.brandSub} size="sm" />
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed">
              {t.description}
            </p>

            <div className="pt-2 text-xs font-mono text-emerald-400 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 shrink-0" />
              <span>{t.directBadge}</span>
            </div>
          </ScrollReveal>

          {/* Solutions & Verticals Links */}
          <ScrollReveal variant="fade-up" delay={90} duration={700} className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-sky-400 font-semibold">
              {t.solutionsHeading}
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <Link href={`/${lang}/services/direct-factory-sourcing`} className="hover:text-white transition-colors">
                  {t.links.sourcing}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/services/operations-systems-cmms`} className="hover:text-white transition-colors">
                  {t.links.systems}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/services/operational-quality`} className="hover:text-white transition-colors">
                  {t.links.quality}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/industries`} className="hover:text-white transition-colors">
                  {t.links.industries}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/resources`} className="hover:text-white transition-colors">
                  {t.links.resources}
                </Link>
              </li>
              <li>
                <Link href={`/${lang}/copilot`} className="hover:text-sky-300 transition-colors text-sky-400 flex items-center gap-1">
                  <span>{t.links.copilot}</span>
                </Link>
              </li>
            </ul>
          </ScrollReveal>

          {/* Validation & Credentials */}
          <ScrollReveal variant="fade-up" delay={170} duration={700} className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-300 font-semibold">
              {t.credentialsHeading}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400 font-mono">
              {t.credentials.map((cred) => (
                <li key={cred}>{cred}</li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Direct Contact & Booking */}
          <ScrollReveal variant="fade-up" delay={250} duration={700} className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-300 font-semibold">
              {t.contactHeading}
            </h4>
            <div className="space-y-2 text-xs text-slate-300">
              <p className="text-slate-400">
                {t.contactCopy}
              </p>

              <div className="pt-2">
                <Link
                  href={`/${lang}/book`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-slate-950 font-bold text-xs hover:bg-slate-200 transition-all shadow-md w-full justify-center"
                >
                  <Calendar className="w-3.5 h-3.5 text-blue-600" />
                  <span>{t.bookBtn}</span>
                </Link>
              </div>

              <div className="pt-2 flex items-center gap-3 text-slate-400">
                <a
                  href="https://linkedin.com/in/eduardodesousaops"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                  title="LinkedIn"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
                <a
                  href="mailto:contact@desousaops.com"
                  className="hover:text-white transition-colors"
                  title="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} De Sousa Ops · Eduardo de Sousa. {t.copyright}
          </div>
          <div className="flex flex-wrap items-center gap-4 text-slate-400">
            <Link href={`/${lang}/about`} className="hover:text-white transition-colors">
              {t.links.about}
            </Link>
            <span>•</span>
            <Link href={`/${lang}/industries`} className="hover:text-white transition-colors">
              {t.links.industries}
            </Link>
            <span>•</span>
            <Link href={`/${lang}/resources`} className="hover:text-white transition-colors">
              {t.links.resources}
            </Link>
            <span>•</span>
            <Link href={`/${lang}/pricing`} className="hover:text-white transition-colors">
              {t.links.pricing}
            </Link>
            <span>•</span>
            <Link href={`/${lang}/legal`} className="hover:text-white transition-colors">
              {t.links.legal}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
