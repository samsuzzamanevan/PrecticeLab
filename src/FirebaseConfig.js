// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBezsMsPWXTow0u5WOkxm7VYrqMH4YTzlk",
  authDomain: "precticelab-417bb.firebaseapp.com",
  databaseURL: "https://precticelab-417bb-default-rtdb.firebaseio.com",
  projectId: "precticelab-417bb",
  storageBucket: "precticelab-417bb.firebasestorage.app",
  messagingSenderId: "313304091433",
  appId: "1:313304091433:web:ef5bd520230b13bbe34538",
  measurementId: "G-0JGQKR9471"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app