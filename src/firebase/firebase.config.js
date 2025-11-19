// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAgU6jfKWn7CTo0740ma7bPH4-pjyETuns",
  authDomain: "skillswap-platform-866da.firebaseapp.com",
  projectId: "skillswap-platform-866da",
  storageBucket: "skillswap-platform-866da.firebasestorage.app",
  messagingSenderId: "81730619213",
  appId: "1:81730619213:web:10aa17d771bf4b347c1904"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
