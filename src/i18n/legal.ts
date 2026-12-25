// Политика за поверителност и политика за бисквитки (translations/legal.bg.yaml и legal.en.yaml).
// Немски, френски и румънски показват английския текст.
import { parse } from 'yaml';
import bgText from '../../translations/legal.bg.yaml?raw';
import enText from '../../translations/legal.en.yaml?raw';
import { site } from '../data/site';
import type { Lang } from './index';

export interface LegalPage {
  title: string; description: string; h1a: string; h1b: string;
  intro: string[];
  sections: { t: string; p: string[]; list: string[] }[];
}
export type LegalKey = 'privacy' | 'cookies';

const fill = (text: string) => text.replaceAll('{email}', site.email).replaceAll('{phone}', site.phone);
const bg = parse(fill(bgText)) as Record<LegalKey, LegalPage>;
const en = parse(fill(enText)) as Record<LegalKey, LegalPage>;

for (const k of ['privacy', 'cookies'] as const) {
  if (bg[k].sections.length !== en[k].sections.length) {
    throw new Error(`translations/legal.en.yaml – ${k}: different number of sections than legal.bg.yaml`);
  }
}

export const legalLang = (lang: Lang): 'bg' | 'en' => (lang === 'bg' ? 'bg' : 'en');
export const getLegal = (lang: Lang, key: LegalKey): LegalPage => (lang === 'bg' ? bg : en)[key];
