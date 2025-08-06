
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  projectId: 'noteshare-uaxcq',
  appId: '1:63940917934:web:4ab72ec8c0b8af3c714b3f',
  storageBucket: 'noteshare-uaxcq.firebasestorage.app',
  apiKey: 'AIzaSyCh3XMAxncIKIvBWNwr7ncxigl2JxbiEmA',
  authDomain: 'noteshare-uaxcq.firebaseapp.com',
  messagingSenderId: '63940917934',
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
