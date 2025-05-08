// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBlQqrQr_2AzwUMNEz9XehheR5rk_ods-M",
  authDomain: "a9-paynow.firebaseapp.com",
  projectId: "a9-paynow",
  storageBucket: "a9-paynow.firebasestorage.app",
  messagingSenderId: "863406280606",
  appId: "1:863406280606:web:b19e71f63192699e05d08f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);