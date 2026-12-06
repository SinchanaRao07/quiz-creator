// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getDatabase } from "firebase/database";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC_y9yhFhKoJXBkLRAL6En5y_Wm2a67h4A",
  authDomain: "quiz-creator-d4271.firebaseapp.com",
  databaseURL: "https://quiz-creator-d4271-default-rtdb.asia-southeast1.firebasedatabase.app/",
  projectId: "quiz-creator-d4271",
  storageBucket: "quiz-creator-d4271.firebasestorage.app",
  messagingSenderId: "68734085614",
  appId: "1:68734085614:web:c58914149c3772bec846ff"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database };