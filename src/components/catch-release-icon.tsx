import { useTranslation } from '@/lib/language';
export function CatchReleaseIcon() {
  const { language } = useTranslation();
  return <svg viewBox="0 0 120 120" className="catch-release-icon" aria-hidden="true">
    {[0, 120, 240].map(angle => <g key={angle} transform={`rotate(${angle} 60 60)`}>
      <path fill="currentColor" d="M29 34C31 12 45 3 61 5c17 2 28 13 32 29l-7-3-4 9C83 20 72 11 62 12 47 12 47 36 32 40c-4 1-4-2-3-6Z" />
      <circle cx="36" cy="32" r="1.8" fill="var(--ink)" />
    </g>)}
    <g fill="currentColor" textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight="900">
      <text x="60" y="51" fontSize="13">{language === 'EN' ? 'CATCH' : language === 'ES' ? 'CAPTURA' : 'PESQUE'}</text>
      <text x="60" y="65" fontSize="12">{language === 'EN' ? '&' : language === 'ES' ? 'Y' : 'E'}</text>
      <text x="60" y="82" fontSize={language === 'BR' ? 19 : 14}>{language === 'EN' ? 'RELEASE' : language === 'ES' ? 'SUELTA' : 'SOLTE'}</text>
    </g>
  </svg>;
}
