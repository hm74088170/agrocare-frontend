import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD9Vgh6QoZ-fkknaCEBbFeiVUJdhgPo-3E",
  authDomain: "agrocare-a3757.firebaseapp.com",
  projectId: "agrocare-a3757",
  storageBucket: "agrocare-a3757.firebasestorage.app",
  messagingSenderId: "949807638678",
  appId: "1:949807638678:web:397d58248ee6f118d63ab7"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);