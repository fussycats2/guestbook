import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  // 💡 [과제 1] Firebase 콘솔에서 복사한 설정값을 여기에 넣으세요!
  apiKey: "AIzaSyD5toERnwyj6z0R3Pfo4HGR-G7GalZeCQQ",
  authDomain: "reactfirebase-871aa.firebaseapp.com",
  projectId: "reactfirebase-871aa",
  storageBucket: "reactfirebase-871aa.firebasestorage.app",
  messagingSenderId: "1017750307843",
  appId: "1:1017750307843:web:af86839f5213dff2037a36",
  measurementId: "G-TB9SCC7FHD",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
