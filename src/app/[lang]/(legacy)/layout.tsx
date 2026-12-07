import React from 'react';
import { notFound } from 'next/navigation';
import { Locale } from '@/types';
import { isValidLocale } from '@/lib/i18n';
import { getCVData } from '@/data/cv-data';
import Header from '@/components/navigation/Header';
import Footer from '@/components/navigation/Footer';
import InteractiveBackground from '@/components/ui/InteractiveBackground';

export default async function LegacyLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const cvData = getCVData(lang as Locale);

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden bg-[#07090e]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-cyan-500 focus:text-slate-950 focus:font-bold focus:rounded-lg focus:shadow-2xl focus:outline-none focus:ring-2 focus:ring-cyan-300"
      >
        Skip to main content
      </a>
      <InteractiveBackground />
      <Header currentLocale={lang as Locale} cvData={cvData} />
      <main id="main-content" className="flex-grow">
        {children}
      </main>
      <Footer currentLocale={lang as Locale} cvData={cvData} />
    </div>
  );
}
