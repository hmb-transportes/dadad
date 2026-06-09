const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "SEU_SENDER_ID",
  appId: "SEU_APP_ID"
};

// Initialize Firebase
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js';
import { getStorage } from 'https://www.gstatic.com/firebasejs/10.7.0/firebase-storage.js';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Export for use in app.js
window.$firebase = {
  app,
  auth,
  db,
  storage,
  // Auth functions
  signInWithEmailAndPassword: (auth, email, password) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js').then(m => m.signInWithEmailAndPassword(auth, email, password)),
  createUserWithEmailAndPassword: (auth, email, password) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js').then(m => m.createUserWithEmailAndPassword(auth, email, password)),
  signOut: (auth) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js').then(m => m.signOut(auth)),
  onAuthStateChanged: (auth, callback) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js').then(m => m.onAuthStateChanged(auth, callback)),
  updateProfile: (user, profile) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js').then(m => m.updateProfile(user, profile)),
  sendPasswordResetEmail: (auth, email, actionCodeSettings) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js').then(m => m.sendPasswordResetEmail(auth, email, actionCodeSettings)),
  verifyPasswordResetCode: (auth, code) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js').then(m => m.verifyPasswordResetCode(auth, code)),
  confirmPasswordReset: (auth, code, newPassword) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js').then(m => m.confirmPasswordReset(auth, code, newPassword)),
  // Firestore functions
  collection: (db, path) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js').then(m => m.collection(db, path)),
  doc: (db, path, ...pathSegments) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js').then(m => m.doc(db, path, ...pathSegments)),
  getDoc: (ref) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js').then(m => m.getDoc(ref)),
  getDocs: (query) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js').then(m => m.getDocs(query)),
  getDocFromCache: (ref) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js').then(m => m.getDocFromCache(ref)),
  getDocFromServer: (ref) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js').then(m => m.getDocFromServer(ref)),
  setDoc: (ref, data) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js').then(m => m.setDoc(ref, data)),
  updateDoc: (ref, data) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js').then(m => m.updateDoc(ref, data)),
  deleteDoc: (ref) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js').then(m => m.deleteDoc(ref)),
  addDoc: (collectionRef, data) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js').then(m => m.addDoc(collectionRef, data)),
  query: (collectionRef, ...constraints) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js').then(m => m.query(collectionRef, ...constraints)),
  where: (field, op, value) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js').then(m => m.where(field, op, value)),
  orderBy: (field, direction) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js').then(m => m.orderBy(field, direction)),
  limit: (n) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js').then(m => m.limit(n)),
  onSnapshot: (query, callback, onError) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js').then(m => m.onSnapshot(query, callback, onError)),
  serverTimestamp: () => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js').then(m => m.serverTimestamp()),
  // Storage functions
  ref: (storage, path) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-storage.js').then(m => m.ref(storage, path)),
  uploadBytes: (ref, data) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-storage.js').then(m => m.uploadBytes(ref, data)),
  getDownloadURL: (ref) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-storage.js').then(m => m.getDownloadURL(ref)),
  deleteObject: (ref) => import('https://www.gstatic.com/firebasejs/10.7.0/firebase-storage.js').then(m => m.deleteObject(ref))
};

window.$firebaseReady = true;
document.dispatchEvent(new Event('firebase-ready'));

console.log('✅ Firebase initialized successfully');
