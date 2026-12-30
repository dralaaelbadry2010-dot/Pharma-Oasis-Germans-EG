import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { Language, translations } from '../utils/i18n';

interface ClinicalDisclaimerProps {
  lang: Language;
  variant?: 'banner' | 'badge';
}

export const ClinicalDisclaimer: React.FC<ClinicalDisclaimerProps> = ({ lang, variant = 'banner' }) => {
  const t = translations[lang];

  if (variant === 'badge') {
    return (
      <span
        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-300 text-amber-800 text-[11px] font-bold"
        dir={lang === 'ar' ? 'rtl' : 'ltr'}
      >
        <AlertTriangle className="h-3.5 w-3.5 text-amber-600 shrink-0" />
        <span>{t.clinicalDisclaimerBadge}</span>
      </span>
    );
  }

  return (
    <div
      className="bg-amber-50 border-b border-amber-200 px-4 sm:px-6 py-2.5"
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
    >
      <div className="mx-auto max-w-7xl flex items-start sm:items-center gap-2.5">
        <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
        <p className="text-xs text-amber-900 leading-relaxed font-medium">
          <strong className="font-bold">{t.clinicalDisclaimerTitle}:</strong> {t.clinicalDisclaimerBody}
        </p>
      </div>
    </div>
  );
};
