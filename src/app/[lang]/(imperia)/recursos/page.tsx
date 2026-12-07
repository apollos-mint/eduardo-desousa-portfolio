import { redirect } from 'next/navigation';

export default async function RecursosRedirectPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  redirect(`/${lang || 'es'}/resources`);
}
