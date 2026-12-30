import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { Drug } from '../types';
import { Language } from './i18n';
import { getFeaturedDrug, toDateKey } from './dailyFeature';

const SEEN_KEY = 'pharmapulse_last_seen_featured_v1';
const NATIVE_NOTIFICATION_ID_START = 7700;
const NATIVE_NOTIFICATION_DAYS_AHEAD = 21;

/**
 * Native platforms (Android/iOS via Capacitor): schedule a local notification
 * for each of the next N days, pointing at whichever drug the rotation
 * algorithm will feature that day. These fire even if the app is fully
 * closed, no backend required.
 */
export async function scheduleNativeDailyNotifications(allDrugs: Drug[], lang: Language): Promise<void> {
  if (!Capacitor.isNativePlatform() || allDrugs.length === 0) return;

  try {
    const perm = await LocalNotifications.checkPermissions();
    if (perm.display !== 'granted') {
      const req = await LocalNotifications.requestPermissions();
      if (req.display !== 'granted') return;
    }

    const pending = await LocalNotifications.getPending();
    const toCancel = pending.notifications.filter(
      n => n.id >= NATIVE_NOTIFICATION_ID_START && n.id < NATIVE_NOTIFICATION_ID_START + 10000
    );
    if (toCancel.length > 0) {
      await LocalNotifications.cancel({ notifications: toCancel.map(n => ({ id: n.id })) });
    }

    const notifications = [];
    const now = new Date();
    for (let i = 0; i < NATIVE_NOTIFICATION_DAYS_AHEAD; i++) {
      const day = new Date(now);
      day.setDate(day.getDate() + i);
      day.setHours(9, 0, 0, 0);
      if (day.getTime() <= now.getTime()) continue;

      const drug = getFeaturedDrug(allDrugs, day);
      if (!drug) continue;

      const name = lang === 'ar' ? drug.genericNameAr : drug.genericName;
      notifications.push({
        id: NATIVE_NOTIFICATION_ID_START + i,
        title: lang === 'ar' ? 'دواء اليوم - pharma Oasis' : "Drug of the Day - pharma Oasis",
        body: lang === 'ar' ? `دواء اليوم: ${name}` : `Today's featured drug: ${name}`,
        schedule: { at: day }
      });
    }

    if (notifications.length > 0) {
      await LocalNotifications.schedule({ notifications });
    }
  } catch {
    // Permissions denied or plugin unavailable — fail silently, the web
    // notification path below still covers browser usage.
  }
}

/**
 * Web/PWA: if the user has granted Notification permission, fire a browser
 * notification the first time a new featured drug is detected in this
 * session (i.e. the calendar day rolled over while the tab was open, or the
 * user is opening the app on a new day). This only works while the page or
 * app is actually open — true background push needs a server, which this
 * app does not yet have.
 */
export function notifyIfFeaturedDrugChanged(featuredDrug: Drug | undefined, lang: Language): void {
  if (Capacitor.isNativePlatform()) return;
  if (!featuredDrug) return;
  if (typeof window === 'undefined' || !('Notification' in window)) return;
  if (Notification.permission !== 'granted') return;

  const marker = `${toDateKey(new Date())}:${featuredDrug.id}`;
  const lastSeen = localStorage.getItem(SEEN_KEY);

  if (lastSeen === null) {
    // First ever visit with permission granted — just record, don't notify.
    localStorage.setItem(SEEN_KEY, marker);
    return;
  }

  if (lastSeen !== marker) {
    const name = lang === 'ar' ? featuredDrug.genericNameAr : featuredDrug.genericName;
    try {
      new Notification(lang === 'ar' ? 'دواء اليوم - pharma Oasis' : 'Drug of the Day - pharma Oasis', {
        body: lang === 'ar' ? `دواء اليوم: ${name}` : `Today's featured drug: ${name}`,
        icon: '/icons/icon-192.png'
      });
    } catch {
      // Some browsers restrict Notification() outside a service worker.
    }
    localStorage.setItem(SEEN_KEY, marker);
  }
}

export async function requestWebNotificationPermission(): Promise<NotificationPermission | 'unsupported'> {
  if (typeof window === 'undefined' || !('Notification' in window)) return 'unsupported';
  if (Notification.permission === 'granted' || Notification.permission === 'denied') {
    return Notification.permission;
  }
  return Notification.requestPermission();
}
