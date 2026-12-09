// TO TKA WEB - FIREBASE CONFIG
// Isi dengan firebaseConfig dari Firebase Console > Project settings > Your apps
const firebaseConfig = {
  apiKey: "ISI_API_KEY",
  authDomain: "ISI_PROJECT_ID.firebaseapp.com",
  projectId: "ISI_PROJECT_ID",
  storageBucket: "ISI_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "ISI_MESSAGING_SENDER_ID",
  appId: "ISI_APP_ID"
};

let db = null;
const firebaseConfigured = !firebaseConfig.apiKey.startsWith("ISI_");
if (firebaseConfigured && typeof firebase !== "undefined") {
  try { firebase.initializeApp(firebaseConfig); db = firebase.firestore(); console.log("Firebase connected"); }
  catch (e) { console.error("Firebase init error", e); }
}
