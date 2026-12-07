import { ImperiaDictionary, SupportedImperiaLang } from './types';
import { es } from './es';
import { en } from './en';
import { de } from './de';
import { fr } from './fr';
import { nl } from './nl';
import { pt } from './pt';

export type { ImperiaDictionary, SupportedImperiaLang };

export const SUPPORTED_IMPERIA_LANGS: SupportedImperiaLang[] = ['es', 'en', 'de', 'fr', 'nl', 'pt'];

const DICTIONARIES: Record<SupportedImperiaLang, ImperiaDictionary> = {
  es,
  en,
  de,
  fr,
  nl,
  pt,
};

export function getImperiaCopy(lang?: string): ImperiaDictionary {
  const normalized = (lang || 'es').toLowerCase() as SupportedImperiaLang;
  return DICTIONARIES[normalized] ?? DICTIONARIES.es;
}
