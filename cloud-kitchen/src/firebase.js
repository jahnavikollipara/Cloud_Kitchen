// firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyDeibC9Vezk3CPfeMSH0nF8w6tfqGEITdc",
  authDomain: "home-food-delivary.firebaseapp.com",
  projectId: "home-food-delivary",
  storageBucket: "home-food-delivary.firebasestorage.app",
  messagingSenderId: "385956922312",
  appId: "1:385956922312:web:7a1740056c050ea382f6fd",
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Initialize Auth
const auth = getAuth(app);

// ✅ Initialize Firestore (NEW)
const db = getFirestore(app);

// ✅ Export both
export { auth, db };