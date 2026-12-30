import React, { useState } from 'react';
import {
  Smartphone,
  CheckCircle2,
  X,
  ShieldCheck,
  Zap,
  Share2,
  PlusSquare,
  Download,
  Store
} from 'lucide-react';
import officialLogo from '../assets/images/official_logo_1787610933915.jpg';
import { Language, translations } from '../utils/i18n';
import { useInstallPrompt } from '../hooks/useInstallPrompt';

interface InstallAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const InstallAppModal: React.FC<InstallAppModalProps> = ({ isOpen, onClose, lang }) => {
  const t = translations[lang];
  const { platform, isInstalled, canPromptNatively, promptInstall } = useInstallPrompt();
  const [outcome, setOutcome] = useState<'accepted' | 'dismissed' | null>(null);

  if (!isOpen) return null;

  const handleInstallClick = async () => {
    const result = await promptInstall();
    if (result === 'accepted' || result === 'dismissed') setOutcome(result);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-xl rounded-2xl bg-white text-slate-900 border border-slate-200 shadow-2xl overflow-hidden card-3d">
        <div className="german-flag-trim w-full" />

        <div className="bg-[#0b1329] text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-white p-1 border border-slate-700 shadow-md flex items-center justify-center shrink-0">
              <img src={officialLogo} alt="Pharma Oasis Official Logo" className="h-full w-full object-contain" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold text-base sm:text-lg text-white">pharma Oasis</span>
              </div>
              <p className="text-xs text-slate-300">
                {lang === 'ar' ? 'تثبيت التطبيق ليعمل بدون متصفح' : 'Install the app to run without a browser'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5 text-right" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 flex flex-col items-center text-center space-y-1">
              <Smartphone className="h-5 w-5 text-blue-600" />
              <span className="font-bold text-slate-900">
                {lang === 'ar' ? 'شاشة كاملة بدون متصفح' : 'Full-Screen Standalone'}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 flex flex-col items-center text-center space-y-1">
              <Zap className="h-5 w-5 text-emerald-600" />
              <span className="font-bold text-slate-900">
                {lang === 'ar' ? 'سريع وجاهز دون اتصال' : 'Fast, offline-ready'}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 flex flex-col items-center text-center space-y-1">
              <ShieldCheck className="h-5 w-5 text-amber-600" />
              <span className="font-bold text-slate-900">Pharma Oasis Germans EG</span>
            </div>
          </div>

          {isInstalled ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
              <p className="text-sm font-semibold text-emerald-900">
                {lang === 'ar' ? 'التطبيق مثبت بالفعل على جهازك.' : 'The app is already installed on this device.'}
              </p>
            </div>
          ) : outcome === 'accepted' ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-3">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
              <p className="text-sm font-semibold text-emerald-900">
                {lang === 'ar' ? 'جاري التثبيت على جهازك الآن.' : 'Installing on your device now.'}
              </p>
            </div>
          ) : canPromptNatively ? (
            <button
              onClick={handleInstallClick}
              className="w-full py-3 px-5 rounded-xl btn-3d-primary text-white font-bold text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <Download className="h-4 w-4" />
              <span>{lang === 'ar' ? 'تثبيت التطبيق الآن' : 'Install app now'}</span>
            </button>
          ) : platform === 'ios-safari' ? (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
              <div className="font-bold text-sm text-slate-900">
                {lang === 'ar' ? 'على آيفون/آيباد (Safari):' : 'On iPhone/iPad (Safari):'}
              </div>
              <ol className="space-y-2 text-xs text-slate-700 list-decimal list-inside font-medium leading-relaxed">
                <li className="flex items-center gap-1.5">
                  <Share2 className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                  {lang === 'ar' ? 'اضغط زر المشاركة (Share) في أسفل الشاشة.' : 'Tap the Share button at the bottom of the screen.'}
                </li>
                <li className="flex items-center gap-1.5">
                  <PlusSquare className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                  {lang === 'ar' ? 'اختر "إضافة إلى الشاشة الرئيسية".' : 'Choose "Add to Home Screen".'}
                </li>
                <li>{lang === 'ar' ? 'سيظهر أيقونة التطبيق وتعمل بشاشة كاملة.' : 'The app icon will appear and run full-screen.'}</li>
              </ol>
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium leading-relaxed">
              {lang === 'ar'
                ? 'افتح قائمة المتصفح واختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".'
                : 'Open your browser menu and choose "Install App" or "Add to Home screen".'}
            </div>
          )}

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5">
            <Store className="h-4 w-4 text-slate-500 shrink-0 mt-0.5" />
            <p className="text-[11px] text-slate-600 leading-relaxed">
              {lang === 'ar'
                ? 'الإصدار الرسمي على متاجر Google Play وApple App Store وMicrosoft Store قيد التجهيز حالياً — سيتم الإعلان عنه فور توفره.'
                : 'Official listings on Google Play, the Apple App Store, and the Microsoft Store are in progress — we will announce them once published.'}
            </p>
          </div>

          <div className="text-[11px] text-slate-500 text-center pt-2 border-t border-slate-100">
            {lang === 'ar' ? (
              <span>للدعم: <strong>Dr. Alaa Elbadry</strong> (00201552881999) • pharma Oasis Germans EG</span>
            ) : (
              <span>Support: <strong>Dr. Alaa Elbadry</strong> (00201552881999) • pharma Oasis Germans EG</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
