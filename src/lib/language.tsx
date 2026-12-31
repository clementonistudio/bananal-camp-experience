import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { translations } from './translations';

export type Language = 'BR' | 'EN' | 'ES';
export function translate(value: string | number, language: Language): string {
  const text = String(value);
  if (language === 'BR') return text;
  const entry = translations[text.trim()];
  if (entry) return text.replace(text.trim(), entry[language === 'EN' ? 0 : 1]);
  for (const [prefix, en, es] of [['Expandir: ', 'Expand: ', 'Ampliar: '], ['Ampliar ilustração de ', 'Enlarge illustration of ', 'Ampliar ilustración de '], ['Semanas de ', 'Weeks in ', 'Semanas de ']] as const) {
    if (text.startsWith(prefix)) return (language === 'EN' ? en : es) + translate(text.slice(prefix.length), language);
  }
  return text;
}
const LanguageContext = createContext({ language: 'BR' as Language, setLanguage: (_language: Language) => {}, t: (text: string | number) => String(text) });
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, updateLanguage] = useState<Language>('BR');
  useEffect(() => {
    const query = new URL(location.href).searchParams.get('lang')?.toUpperCase();
    let saved: string | null = null;
    try { saved = localStorage.getItem('camp-language'); } catch { /* Storage is optional. */ }
    const selected = query ?? saved;
    if (selected === 'EN' || selected === 'ES' || selected === 'BR') updateLanguage(selected);
  }, []);
  const setLanguage = (next: Language) => {
    updateLanguage(next);
    try { localStorage.setItem('camp-language', next); } catch { /* Storage is optional. */ }
    const url = new URL(location.href);
    if (next === 'BR') url.searchParams.delete('lang'); else url.searchParams.set('lang', next.toLowerCase());
    history.replaceState(history.state, '', url);
  };
  useEffect(() => {
    document.documentElement.lang = { BR: 'pt-BR', EN: 'en', ES: 'es' }[language];
    const originals = new Map<Element, string>();
    document.querySelectorAll('title, meta[name="description"], meta[property="og:title"], meta[property="og:description"], meta[property="og:image:alt"], meta[name="twitter:title"], meta[name="twitter:description"], meta[name="twitter:image:alt"]').forEach(element => {
      const original = element.tagName === 'TITLE' ? element.textContent ?? '' : element.getAttribute('content') ?? '';
      originals.set(element, original);
      if (element.tagName === 'TITLE') element.textContent = translate(original, language); else element.setAttribute('content', translate(original, language));
    });
    return () => originals.forEach((original, element) => { if (element.tagName === 'TITLE') element.textContent = original; else element.setAttribute('content', original); });
  }, [language]);
  const t = useCallback((text: string | number) => translate(text, language), [language]);
  return <LanguageContext.Provider value={{ language, setLanguage, t }}>{children}</LanguageContext.Provider>;
}
export const useTranslation = () => useContext(LanguageContext);

export function weekLabel(language: Language, week: number, month?: string): string {
  if (language === 'BR') return month ? `${week}ª semana de ${month.toLowerCase()} de 2027` : `${week}ª semana`;
  const name = month ? translate(month, language) : '';
  return language === 'EN' ? `Week ${week}${month ? ` of ${name} 2027` : ''}` : `Semana ${week}${month ? ` de ${name.toLowerCase()} de 2027` : ''}`;
}
