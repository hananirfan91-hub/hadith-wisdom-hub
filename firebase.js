import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC6rQHD2C2NwnR898ANaWTYBCLzfyRY2q0",
  authDomain: "command-b5e7e.firebaseapp.com",
  projectId: "command-b5e7e",
  storageBucket: "command-b5e7e.firebasestorage.app",
  messagingSenderId: "736349671786",
  appId: "1:736349671786:web:a7acb79907b0e26e941513"
};


export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
