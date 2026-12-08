
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAts5DeHh8Jyet-9FAXtOm_Z9CzAJKeFmQ",
  authDomain: "tuttoqui-17069.firebaseapp.com",
  projectId: "tuttoqui-17069",
  storageBucket: "tuttoqui-17069.firebasestorage.app",
  messagingSenderId: "429876342341",
  appId: "1:429876342341:web:4742178c27463d46c9fd2c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);