import React from 'react';
import { notFound } from 'next/navigation';
import { Locale } from '@/types';
import { isValidLocale, getAllStaticLocaleParams } from '@/lib/i18n';
import JsonLd from '@/components/seo/JsonLd';
import TelemetryProvider from '@/components/telemetry/TelemetryProvider';

export function generateStaticParams() {
  return getAllStaticLocaleParams();
}

export default async function LocalizedLayout({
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

  return (
    <>
      <JsonLd lang={lang as Locale} />
      <TelemetryProvider />
      {children}
    </>
  );
}
