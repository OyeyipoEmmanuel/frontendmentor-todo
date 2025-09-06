import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const processEnv = import.meta.env

const firebaseConfig = {
  apiKey: processEnv.VITE_FIREBASE_API_KEY,
  authDomain: processEnv.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: processEnv.VITE_FIREBASE_PROJECTID,
  storageBucket: processEnv.VITE_FIREBASE_STORAGEBUCKET,
  messagingSenderId: processEnv.VITE_FIREBASE_MESSAGING_SENDERID,
  appId: processEnv.VITE_FIREBASE_APPID,
  measurementId: processEnv.VITE_FIREBASE_MEASUREMENTID
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getFirestore(app)
