'use client';

import React, { use, useState } from 'react';
import Link from 'next/link';
import ImperiaHeader from '@/components/imperia/ImperiaHeader';
import ImperiaFooter from '@/components/imperia/ImperiaFooter';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { getImperiaCopy } from '@/data/imperia-locales';
import {
  Calendar,
  Clock,
  ShieldCheck,
  ArrowLeft,
  CheckCircle2,
  Send,
} from 'lucide-react';

export default function BookingPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolved = use(params);
  const lang = resolved?.lang || 'es';
  const sub = getImperiaCopy(lang).subpages;
  const t = sub.book;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [bottleneck, setBottleneck] = useState('');
  const [slotIdx, setSlotIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const selectedSlot = t.slots[slotIdx] ?? t.slots[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col font-sans overflow-x-hidden max-w-full">
      <ImperiaHeader currentLang={lang} />

      <main className="flex-1 pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full space-y-8">
        {/* Breadcrumb */}
        <ScrollReveal variant="fade" delay={0} duration={500} immediate>
          <div className="flex items-center justify-between flex-wrap gap-3 text-xs font-mono">
            <div className="flex items-center gap-2 text-slate-400">
              <Link href={`/${lang}`} className="hover:text-white flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> {sub.homeLabel}
              </Link>
              <span>/</span>
              <span className="text-sky-400">{t.breadcrumb}</span>
            </div>

            <div className="text-emerald-400 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> {t.privacyTitle}
            </div>
          </div>
        </ScrollReveal>

        {/* Title */}
        <ScrollReveal variant="blur-up" delay={60} duration={700} immediate>
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-xs font-mono">
              <Calendar className="w-3.5 h-3.5" />
              <span>{t.badge}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
              {t.title}
            </h1>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">
              {t.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {!submitted ? (
          <ScrollReveal variant="scale-up" delay={140} duration={740} immediate>
          <div className="rounded-2xl bg-slate-900/80 border border-white/10 p-6 sm:p-8 backdrop-blur-2xl shadow-2xl space-y-6">
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-start gap-2.5 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-emerald-300 mr-1">{t.privacyTitle}</strong>
                <span>{t.privacyDesc}</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2.5">
                <label className="text-xs font-semibold text-slate-200 block">
                  {t.slotHeading}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {t.slots.map((slot, idx) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSlotIdx(idx)}
                      className={`p-3 rounded-xl border text-xs font-mono text-left transition-all cursor-pointer ${
                        slotIdx === idx
                          ? 'bg-sky-500/20 border-sky-500 text-sky-300 font-semibold'
                          : 'bg-slate-950/40 border-white/5 text-slate-400 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 inline mr-1.5" />
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4 pt-2 border-t border-white/10">
                <div className="text-xs font-semibold text-slate-200">{t.formTitle}</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">
                      {t.nameLabel}
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.namePlaceholder}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-950/70 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-300">
                      {t.emailLabel}
                    </label>
                    <input
                      type="email"
                      required
                      placeholder={t.emailPlaceholder}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-950/70 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-300">
                    {t.bottleneckLabel}
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder={t.bottleneckPlaceholder}
                    value={bottleneck}
                    onChange={(e) => setBottleneck(e.target.value)}
                    className="w-full bg-slate-950/70 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500/50 resize-none"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-sm transition-all shadow-lg shadow-sky-500/25 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.submitBtn}</span>
                </button>
              </div>
            </form>
          </div>
          </ScrollReveal>
        ) : (
          <div className="rounded-2xl bg-slate-900/90 border border-emerald-500/30 p-8 text-center space-y-4 animate-in zoom-in-95 duration-300">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-2xl font-bold text-white">
              {t.successTitle}
            </h3>
            <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
              {t.successBodyPrefix} <strong>{name}</strong>. {t.successBodyMid}{' '}
              <strong>{email}</strong>.
            </p>
            <div className="text-xs font-mono text-sky-400">
              {t.successSlotLabel} {selectedSlot}
            </div>
            <div className="pt-4">
              <Link
                href={`/${lang}`}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs transition-colors"
              >
                <span>{t.backHomeBtn}</span>
              </Link>
            </div>
          </div>
        )}
      </main>

      <ImperiaFooter lang={lang} />
    </div>
  );
}
