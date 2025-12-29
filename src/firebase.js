import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// TODO: Lütfen Firebase Konsolundan (https://console.firebase.google.com/)
// yeni bir proje oluşturun ve size verilen "firebaseConfig" nesnesini buraya yapıştırın.
const firebaseConfig = {
    apiKey: "AIzaSyA20s8WHTiUf_o7n790DAXoKK0pZnWiM5M",
    authDomain: "stok-takip-5b87a.firebaseapp.com",
    projectId: "stok-takip-5b87a",
    storageBucket: "stok-takip-5b87a.firebasestorage.app",
    messagingSenderId: "374137692216",
    appId: "1:374137692216:web:a0814372a36521041346cd",
    measurementId: "G-P0CR5R019W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
