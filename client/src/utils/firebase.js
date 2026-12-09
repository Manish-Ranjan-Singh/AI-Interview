
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-36a6d.firebaseapp.com",
  projectId: "interviewiq-36a6d",
  storageBucket: "interviewiq-36a6d.firebasestorage.app",
  messagingSenderId: "336260409453",
  appId: "1:336260409453:web:d60e06bb1d1e99fb9a3764"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}