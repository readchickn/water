// Firebase web-app configuration for Water Quality Academy.
// Firebase Authentication: Email/Password
// Firestore: (default) database, production mode; rules in firestore.rules.
export const firebaseConfig = {
  apiKey: "AIzaSyC0IXS_LHYKyC4zN7FrBMvCnQVXPbCvCao",
  authDomain: "waterqualityacademy.firebaseapp.com",
  projectId: "waterqualityacademy",
  storageBucket: "waterqualityacademy.firebasestorage.app",
  messagingSenderId: "324248995671",
  appId: "1:324248995671:web:2263126f2963557856e012"
};
export const firebaseEnabled = !Object.values(firebaseConfig).some(v => String(v).includes("YOUR_"));