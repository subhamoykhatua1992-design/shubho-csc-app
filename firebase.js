
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBsHR4NwSpQH1USgbaXSp2sUtieGiwR03A",
  authDomain: "shubho-csc.firebaseapp.com",
  projectId: "shubho-csc",
  storageBucket: "shubho-csc.firebasestorage.app",
  messagingSenderId: "382191744056",
  appId: "1:382191744056:web:781909e531485976b662cd",
  measurementId: "G-QM3175S0VC"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
