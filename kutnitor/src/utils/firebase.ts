import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCrLaPc2yl04zhzaPWERFJYaOlsTYmOSiE",
  authDomain: "kutnitor.firebaseapp.com",
  projectId: "kutnitor",
  storageBucket: "kutnitor.firebasestorage.app",
  messagingSenderId: "928351601103",
  appId: "1:928351601103:web:c8330498a7abf98cc752ba"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);