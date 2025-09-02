// src/firebase.js
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import {getAuth} from 'firebase/auth'
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyA6ZKxBpb9u-tYW66Ti06R__VaAxueb4ZQ",
    authDomain: "chat-app.firebaseapp.com",
    projectId: "chat-app",
    storageBucket: "chat-app.appspot.com",
    messagingSenderId: "1032037512589",
    appId: "1:1032037512589:web:63a73cf4ea2ea00bef79c4",
    measurementId: "G-PDTYH54MT5"
  };

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);
const auth = getAuth(firebaseApp);

export { auth };

export default db;
