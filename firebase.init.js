// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBmXGtpLjZHA8rYY7bqfry9tDH3SOJKTm0",
  authDomain: "movie-master-51428.firebaseapp.com",
  projectId: "movie-master-51428",
  storageBucket: "movie-master-51428.firebasestorage.app",
  messagingSenderId: "566302393518",
  appId: "1:566302393518:web:44d7cefefe20da894d993f",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;
export const auth = getAuth(app);
