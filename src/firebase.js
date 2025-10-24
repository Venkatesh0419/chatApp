// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, onSnapshot, query, orderBy } from "firebase/firestore";

 const firebaseConfig = {
    apiKey: "AIzaSyAJz3OHMLKuiITDFbu1umYjnSqqLAqRrwI",
    authDomain: "chat-app-adeb3.firebaseapp.com",
    projectId: "chat-app-adeb3",
    storageBucket: "chat-app-adeb3.firebasestorage.app",
    messagingSenderId: "361320895149",
    appId: "1:361320895149:web:d7417dd81f140072a3ec24"
  };

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, collection, addDoc, onSnapshot, query, orderBy };
