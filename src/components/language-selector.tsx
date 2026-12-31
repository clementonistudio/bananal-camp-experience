import { Globe } from 'lucide-react';
import { useTranslation, type Language } from '@/lib/language';

export function LanguageSelector() {
  const { language, setLanguage, t } = useTranslation();
  return <div className="language-selector"><Globe size={19} aria-hidden="true" /><label className="sr-only" htmlFor="camp-language">{t('Idioma')}</label><select id="camp-language" value={language} onChange={event => setLanguage(event.target.value as Language)} aria-label={t('Idioma')}><option value="BR" lang="pt-BR">BR</option><option value="EN" lang="en">EN</option><option value="ES" lang="es">ES</option></select></div>;
}
