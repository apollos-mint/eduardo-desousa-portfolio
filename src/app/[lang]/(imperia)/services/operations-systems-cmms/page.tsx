import React from 'react';
import ImperiaServiceDetailPage from '@/components/imperia/ImperiaServiceDetailPage';

export default async function OperationsSystemsCMMSPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang || 'es';
  return <ImperiaServiceDetailPage lang={lang} serviceKey="systems" />;
}
