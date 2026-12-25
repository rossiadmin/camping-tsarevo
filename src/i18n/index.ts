import { parse } from 'yaml';
import type { Dict } from './types';
import { asset } from '../data/base';
// Текстовете на всеки език са в папка translations/ (един .yaml файл на език).
import bgText from '../../translations/bg.yaml?raw';
import enText from '../../translations/en.yaml?raw';
import deText from '../../translations/de.yaml?raw';
import frText from '../../translations/fr.yaml?raw';
import roText from '../../translations/ro.yaml?raw';

export type { Dict };

// За да добавите език: копирайте translations/en.yaml, преведете го, добавете го тук
// (import + в `sources`), в `locales`, `langNames` и в `i18n.locales` в astro.config.mjs.
export const locales = ['bg', 'en', 'de', 'fr', 'ro'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'bg';

export const langNames: Record<Lang, string> = {
  bg: 'Български',
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  ro: 'Română',
};

const sources: Record<Lang, string> = { bg: bgText, en: enText, de: deText, fr: frText, ro: roText };

// Числата (напр. "b: 25") стават текст, за да няма значение дали са в кавички.
function normalize(v: unknown): unknown {
  if (typeof v === 'number') return String(v);
  if (Array.isArray(v)) return v.map(normalize);
  if (v && typeof v === 'object') {
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, normalize(x)]));
  }
  return v;
}

// Сравнява файла на даден език с bg.yaml и връща понятни съобщения за грешки
// (липсващо или излишно име, различен брой редове в списък).
function compareShape(ref: unknown, obj: unknown, path: string, out: string[]) {
  const where = path || '(top)';
  if (Array.isArray(ref)) {
    if (!Array.isArray(obj)) return void out.push(`${where}: should be a list (lines starting with "-")`);
    if (obj.length !== ref.length) out.push(`${where}: has ${obj.length} items, bg.yaml has ${ref.length}`);
    ref.forEach((r, i) => i < obj.length && compareShape(r, obj[i], `${path}[${i + 1}]`, out));
  } else if (ref && typeof ref === 'object') {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return void out.push(`${where}: has the wrong form`);
    const r = ref as Record<string, unknown>;
    const o = obj as Record<string, unknown>;
    for (const k of Object.keys(r)) {
      if (!(k in o)) out.push(`${path ? path + '.' : ''}${k}: missing`);
      else compareShape(r[k], o[k], path ? `${path}.${k}` : k, out);
    }
    for (const k of Object.keys(o)) if (!(k in r)) out.push(`${path ? path + '.' : ''}${k}: not in bg.yaml (typo?)`);
  } else if (typeof ref === 'string' && typeof obj !== 'string') {
    out.push(`${where}: should be text`);
  }
}

function load(lang: Lang): unknown {
  try {
    return normalize(parse(sources[lang]));
  } catch (e) {
    throw new Error(`translations/${lang}.yaml cannot be read – ${(e as Error).message}`);
  }
}

const bg = load('bg') as Dict;
const dicts = { bg } as Record<Lang, Dict>;
for (const lang of locales) {
  if (lang === 'bg') continue;
  const d = load(lang);
  const problems: string[] = [];
  compareShape(bg, d, '', problems);
  if (problems.length) {
    throw new Error(`translations/${lang}.yaml does not match bg.yaml:\n  - ${problems.join('\n  - ')}`);
  }
  dicts[lang] = d as Dict;
}

export const getDict = (lang: Lang): Dict => dicts[lang];

// Страници (еднакви адреси на всички езици): '' е началната.
export const pageKeys = ['', 'bungalows', 'apartments', 'campers', 'pool', 'prices', 'contact', 'privacy-policy', 'cookie-policy'] as const;
export type PageKey = (typeof pageKeys)[number];

// Включва подпапката на прегледа в GitHub Pages, ако има такава (вижте src/data/base.ts).
export function pagePath(lang: Lang, page: PageKey | string = ''): string {
  const tail = page ? `${page}/` : '';
  return asset(lang === defaultLang ? `/${tail}` : `/${lang}/${tail}`);
}

// Откриване на езика от адреса, напр. /de/pool/ -> 'de'
export function langFromPath(pathname: string): Lang {
  const first = pathname.slice(asset('').length).split('/').filter(Boolean)[0];
  return (locales as readonly string[]).includes(first) ? (first as Lang) : defaultLang;
}
