import React from 'react';
import { notFound } from 'next/navigation';
import { isValidLocale, getAllStaticLocaleParams } from '@/lib/i18n';
import ImperiaHomeHub from '@/components/imperia/ImperiaHomeHub';
import { getImperiaCopy } from '@/data/imperia-locales';

export function generateStaticParams() {
  return getAllStaticLocaleParams();
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang;
  if (!isValidLocale(lang)) return {};

  const meta = getImperiaCopy(lang).meta;
  return {
    title: meta.siteTitle,
    description: meta.siteDescription,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        en: '/en',
        es: '/es',
        pt: '/pt',
        de: '/de',
        fr: '/fr',
        nl: '/nl',
        'x-default': '/en',
      },
    },
  };
}

export default async function LocalizedHomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang;

  if (!isValidLocale(lang)) {
    notFound();
  }

  return <ImperiaHomeHub initialLanguage={lang} />;
}
