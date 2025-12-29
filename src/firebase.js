import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Lütfen Firebase Konsolundan (https://console.firebase.google.com/)
// yeni bir proje oluşturun ve size verilen "firebaseConfig" nesnesini buraya yapıştırın.
const firebaseConfig = {
    apiKey: "API_KEY_BURAYA",
    authDomain: "PROJE_ID.firebaseapp.com",
    projectId: "PROJE_ID",
    storageBucket: "PROJE_ID.appspot.com",
    messagingSenderId: "SENDER_ID",
    appId: "APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
