import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: "AIzaSyBamzZJ-oAQn02jQPpJkgqny_HHwjKpJwo",
  authDomain: "sistema-avaliacao-b9f43.firebaseapp.com",
  projectId: "sistema-avaliacao-b9f43",
  storageBucket: "sistema-avaliacao-b9f43.firebasestorage.app",
  messagingSenderId: "216758627025",
  appId: "1:216758627025:web:dfc45798be4e67c25833f0"
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export const auth = getAuth(app)
export default app