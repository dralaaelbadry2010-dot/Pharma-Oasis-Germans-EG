import { initializeApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';

/**
 * Firebase is OPTIONAL and inactive until real project keys are supplied.
 *
 * This app currently stores everything (subscription status, saved drugs,
 * preferences) in localStorage only — see utils/storage.ts. That works for
 * a single device but does not sync across a user's phone/tablet/desktop,
 * and anything typed in only lives in that one browser.
 *
 * To activate a real backend:
 *   1. Go to https://console.firebase.google.com and create a project
 *      (free "Spark" plan is enough to start).
 *   2. In Project Settings > General > Your apps, add a "Web app" and
 *      copy the config object it gives you.
 *   3. In Authentication > Sign-in method, enable Email/Password (and
 *      optionally Google) sign-in.
 *   4. In Firestore Database, create a database (start in production
 *      mode) and deploy the rules in firestore.rules (next to this file's
 *      project root) via `firebase deploy --only firestore:rules` (needs
 *      the Firebase CLI and `firebase init` once).
 *   5. Fill in the VITE_FIREBASE_* values in a local .env file (see
 *      .env.example) with the config from step 2.
 *
 * Until those env vars are set, `isFirebaseConfigured()` returns false and
 * every helper in auth.ts / firestore.ts becomes a safe no-op, so the app
 * keeps working exactly as it does today on localStorage alone.
 */

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID
};

export function isFirebaseConfigured(): boolean {
  return Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId);
}

let app: FirebaseApp | null = null;
let authInstance: Auth | null = null;
let dbInstance: Firestore | null = null;

if (isFirebaseConfigured()) {
  app = initializeApp(firebaseConfig);
  authInstance = getAuth(app);
  dbInstance = getFirestore(app);
}

export { app, authInstance as auth, dbInstance as db };
