import ImperiaHomeHub from '@/components/imperia/ImperiaHomeHub';

export default async function RootPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string }>;
}) {
  const resolved = await searchParams;
  const lang = resolved?.lang || 'es';
  return <ImperiaHomeHub initialLanguage={lang} />;
}


