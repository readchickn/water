// Paste your Firebase web-app configuration here.
// Firebase Authentication: Email/Password
// Firestore: create a database and deploy firestore.rules from this repository.
export const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_FIREBASE_APP_ID"
};
export const firebaseEnabled = !Object.values(firebaseConfig).some(v => String(v).includes("YOUR_"));
