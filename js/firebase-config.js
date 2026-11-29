// Paste your Firebase web-app configuration here.
// Firebase Authentication: Email/Password
// Firestore: create a database and deploy firestore.rules from this repository.
export const firebaseConfig = {
  apiKey: "AIzaSyC0IXS_LHYKyC4zN7FrBMvCnQVXPbCvCao",
  authDomain: "waterqualityacademy.firebaseapp.com",
  projectId: "waterqualityacademy",
  storageBucket: "waterqualityacademy.appspot.com",
  messagingSenderId: "324248995671",
  appId: "1:324248995671:web:2263126f2963557856e012"
};
export const firebaseEnabled = !Object.values(firebaseConfig).some(v => String(v).includes("YOUR_"));