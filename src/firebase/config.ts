/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Define a placeholder config that we can safely override
const placeholderConfig = {
  apiKey: "AIzaSyFake_Key_For_Preview_Only_SMM_Panel",
  authDomain: "smm-panel-preview.firebaseapp.com",
  projectId: "smm-panel-preview",
  storageBucket: "smm-panel-preview.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

let app;
let auth: any = null;
let db: any = null;
let isRealFirebase = false;

try {
  // Check if we have firebase-applet-config.json or environment vars
  // To be safe in preview and prevent crashes, we use a try-catch blocks
  const metaEnv = (import.meta as any).env;
  if (metaEnv && metaEnv.VITE_FIREBASE_API_KEY) {
    const firebaseConfig = {
      apiKey: metaEnv.VITE_FIREBASE_API_KEY,
      authDomain: metaEnv.VITE_FIREBASE_AUTH_DOMAIN,
      projectId: metaEnv.VITE_FIREBASE_PROJECT_ID,
      storageBucket: metaEnv.VITE_FIREBASE_STORAGE_BUCKET,
      messagingSenderId: metaEnv.VITE_FIREBASE_MESSAGING_SENDER_ID,
      appId: metaEnv.VITE_FIREBASE_APP_ID
    };
    app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
    auth = getAuth(app);
    db = getFirestore(app);
    isRealFirebase = true;
    console.log("Real Firebase initialized successfully from VITE_ environment variables.");
  } else {
    // Check if we can load from a potential local config or use sandbox mode
    console.log("Firebase not configured with environment variables. Running in High-Fidelity Client Sandbox mode.");
  }
} catch (error) {
  console.warn("Firebase initialization failed. Falling back to High-Fidelity Client Sandbox mode:", error);
}

export { auth, db, isRealFirebase };
export default app;
