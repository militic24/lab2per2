// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAIPqOSkX-ad7Cx78e5FsBf1S9rdMVHYo4",
  authDomain: "crud-52c04.firebaseapp.com",
  projectId: "crud-52c04",
  storageBucket: "crud-52c04.firebasestorage.app",
  messagingSenderId: "838591043731",
  appId: "1:838591043731:web:0d6acd5026c55ee01f1566"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const db = getFirestore(app)

export { db }