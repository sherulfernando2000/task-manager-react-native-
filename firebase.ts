// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth} from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAILechlu8G87LNMoc6rMarg5T12dT8OSs",
  authDomain: "task-manager-75658.firebaseapp.com",
  projectId: "task-manager-75658",
  storageBucket: "task-manager-75658.firebasestorage.app",
  messagingSenderId: "591551618029",
  appId: "1:591551618029:web:ce21b95464b7d9b8d3a5e4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app)