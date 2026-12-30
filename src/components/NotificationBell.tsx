import React, { useEffect, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import { Bell, BellRing } from 'lucide-react';
import { Language, translations } from '../utils/i18n';
import { requestWebNotificationPermission } from '../utils/dailyDrugNotifications';

interface NotificationBellProps {
  lang: Language;
}

export const NotificationBell: React.FC<NotificationBellProps> = ({ lang }) => {
  const t = translations[lang];
  const [permission, setPermission] = useState<NotificationPermission | 'unsupported'>('unsupported');

  useEffect(() => {
    if (Capacitor.isNativePlatform()) return;
    if (typeof window !== 'undefined' && 'Notification' in window) {
      setPermission(Notification.permission);
    }
  }, []);

  // Native platforms get real OS notifications scheduled automatically —
  // no in-app permission button needed there.
  if (Capacitor.isNativePlatform()) return null;
  if (permission === 'unsupported') return null;

  if (permission === 'granted') {
    return (
      <span className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold rounded-lg border border-emerald-500/40 bg-emerald-950/40 text-emerald-300 whitespace-nowrap shadow-xs">
        <BellRing className="h-3.5 w-3.5 text-emerald-400" />
        <span className="font-semibold text-[11px]">{t.notificationsOn}</span>
      </span>
    );
  }

  return (
    <button
      onClick={async () => {
        const result = await requestWebNotificationPermission();
        if (result !== 'unsupported') setPermission(result);
      }}
      className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold rounded-lg border border-amber-500/40 bg-amber-950/40 text-amber-300 hover:bg-amber-900/60 transition-all whitespace-nowrap shadow-xs cursor-pointer"
      title={t.enableNotifications}
    >
      <Bell className="h-3.5 w-3.5 text-amber-400" />
      <span className="font-semibold text-[11px]">{t.enableNotifications}</span>
    </button>
  );
};
