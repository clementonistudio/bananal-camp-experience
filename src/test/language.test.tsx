import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { LanguageProvider, translate, weekLabel } from '@/lib/language';
import { translations } from '@/lib/translations';
import { LanguageSelector } from '@/components/language-selector';

afterEach(() => { cleanup(); localStorage.clear(); history.replaceState({}, '', '/'); });
describe('site languages', () => {
  it('preserves every Portuguese source string exactly', () => {
    for (const source of Object.keys(translations)) expect(translate(source, 'BR')).toBe(source);
    expect(translate(' Os ', 'BR')).toBe(' Os ');
  });
  it('provides both translations for every entry and preserves proper names', () => {
    for (const pair of Object.values(translations)) expect(pair.every(value => value.trim().length > 0)).toBe(true);
    expect(translate('Lagoa da Confusão', 'EN')).toBe('Lagoa da Confusão');
    expect(translate('Rio Javaés', 'ES')).toBe('Río Javaés');
  });
  it('formats selected weeks naturally in all three languages', () => {
    expect(weekLabel('BR', 2, 'Junho')).toBe('2ª semana de junho de 2027');
    expect(weekLabel('EN', 2, 'Junho')).toBe('Week 2 of June 2027');
    expect(weekLabel('ES', 2, 'Junho')).toBe('Semana 2 de junio de 2027');
  });
  it('switches language, updates document language, persists choice and preserves the section anchor', () => {
    history.replaceState({}, '', '/#pacote');
    render(<LanguageProvider><LanguageSelector /></LanguageProvider>);
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'EN' } });
    expect(document.documentElement.lang).toBe('en');
    expect(localStorage.getItem('camp-language')).toBe('EN');
    expect(location.hash).toBe('#pacote');
    expect(location.search).toBe('?lang=en');
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'BR' } });
    expect(document.documentElement.lang).toBe('pt-BR');
    expect(location.search).toBe('');
  });
  it('opens a shared Spanish URL in Spanish', () => {
    history.replaceState({}, '', '/?lang=es');
    render(<LanguageProvider><LanguageSelector /></LanguageProvider>);
    expect(screen.getByRole('combobox')).toHaveValue('ES');
    expect(document.documentElement.lang).toBe('es');
  });
});
