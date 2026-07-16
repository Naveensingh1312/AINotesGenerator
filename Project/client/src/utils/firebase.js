
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "aigen2-19e3b.firebaseapp.com",
  projectId: "aigen2-19e3b",
  storageBucket: "aigen2-19e3b.firebasestorage.app",
  messagingSenderId: "751250592759",
  appId: "1:751250592759:web:c8172662adc0a00dd854f2"
};


const app = initializeApp(firebaseConfig);

const auth = getAuth(app)

const provider = new GoogleAuthProvider()

export {auth , provider}