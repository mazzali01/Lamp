import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Firebase client configuration. It can move to import.meta.env.VITE_FIREBASE_* secrets in CI later.
const firebaseConfig = {
  apiKey: "AIzaSyCVdQe1bC1rlAWM3PtJeBXMI0JiYA-xxFs",
  authDomain: "lamp-portfolio-luna.firebaseapp.com",
  databaseURL: "https://lamp-portfolio-luna-default-rtdb.firebaseio.com",
  projectId: "lamp-portfolio-luna",
  storageBucket: "lamp-portfolio-luna.firebasestorage.app",
  messagingSenderId: "739997216396",
  appId: "1:739997216396:web:cb48086875204afa6355a9"
};

export const app = initializeApp(firebaseConfig);
export const bd = getDatabase(app);
export const auth = getAuth(app);
export const storage = getStorage(app);
