import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration - Using existing cUNIected app project
// The project already has the 'events' collection set up (as shown in the screenshot)
// TODO: Replace with your actual Firebase config from Firebase Console > Project Settings
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN", 
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Note: Make sure Firestore rules allow read/write:
// rules_version = '2';
// service cloud.firestore {
//   match /databases/{database}/documents {
//     match /events/{docId} {
//       allow read, write: if true;
//     }
//   }
// }
