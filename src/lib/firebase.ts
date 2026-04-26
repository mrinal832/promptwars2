import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase only if the API key is provided and valid
const isConfigValid = firebaseConfig.apiKey && firebaseConfig.apiKey !== "your_api_key" && firebaseConfig.apiKey !== "dummy";

let app;
try {
  app = getApps().length > 0 ? getApp() : (isConfigValid ? initializeApp(firebaseConfig) : initializeApp({ apiKey: "mock-key", projectId: "mock-project" }));
} catch (error) {
  console.warn("Firebase initialization failed:", error);
  app = getApps().length > 0 ? getApp() : initializeApp({ apiKey: "mock-key", projectId: "mock-project" });
}

const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
