// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyByWZtW3hBywMQ1X7BQ7tCO8Aj25AqJMKg",
  authDomain: "netfixgpt-b930c.firebaseapp.com",
  projectId: "netfixgpt-b930c",
  storageBucket: "netfixgpt-b930c.firebasestorage.app",
  messagingSenderId: "266649582815",
  appId: "1:266649582815:web:a5027adf95b169f76fbd6a",
  measurementId: "G-CFGMD1EV0X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);