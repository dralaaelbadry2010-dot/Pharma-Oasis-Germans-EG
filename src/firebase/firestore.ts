import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './config';
import { UserSubscription } from '../types';

/**
 * Cross-device sync for a user's subscription/preferences state, keyed by
 * their Firebase Auth UID. Mirrors the shape already used for localStorage
 * in utils/storage.ts so the two can be swapped in/out without changing
 * the rest of the app. See firestore.rules for the matching security
 * rules (a user may only read/write their own document).
 */
export async function loadUserProfile(uid: string): Promise<UserSubscription | null> {
  if (!db) return null;
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? (snap.data() as UserSubscription) : null;
}

export async function saveUserProfile(uid: string, state: UserSubscription): Promise<void> {
  if (!db) return;
  await setDoc(
    doc(db, 'users', uid),
    { ...state, updatedAt: serverTimestamp() },
    { merge: true }
  );
}
