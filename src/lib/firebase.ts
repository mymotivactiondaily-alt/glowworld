import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInAnonymously } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyBLR3y234pD94Tw8gNj8EOpXXItoutds8E",
  authDomain: "glowworld-2026.firebaseapp.com",
  projectId: "glowworld-2026",
  storageBucket: "glowworld-2026.firebasestorage.app",
  messagingSenderId: "1092276755584",
  appId: "1:1092276755584:web:e313b407b72d0fe9f75a65",
  measurementId: "G-HEF48HGJB2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;

// Pas de compte à la simple visite : un compte anonyme n'est créé qu'au premier ajout au panier.
let pendingSignIn: Promise<void> | null = null;

/** Garantit un utilisateur (anonyme au besoin). Les appels simultanés partagent la même promesse. */
export const ensureSignedIn = (): Promise<void> => {
  pendingSignIn ??= auth
    .authStateReady() // laisse une éventuelle session enregistrée se restaurer
    .then(async () => {
      if (!auth.currentUser) await signInAnonymously(auth);
    })
    .finally(() => {
      pendingSignIn = null;
    });
  return pendingSignIn;
};

/** Attend la session (restauration ou connexion anonyme en cours) sans créer de compte. */
export const whenAuthSettled = (): Promise<void> => pendingSignIn ?? auth.authStateReady();

export default app;
