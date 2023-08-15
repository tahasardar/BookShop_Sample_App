import firebase from "firebase/compat/app";
import "firebase/compat/firestore";
import "firebase/compat/auth";
import "firebase/compat/storage";
const firebaseConfig = {
  apiKey: "AIzaSyA7XZysqysZDkod1nXzkh2dhw_c9AAgwgM",
  authDomain: "parezbookshop-57529.firebaseapp.com",
  projectId: "parezbookshop-57529",
  storageBucket: "parezbookshop-57529.appspot.com",
  messagingSenderId: "471839446060",
  appId: "1:471839446060:web:4ffe353525d8f087d1ad89",
  measurementId: "G-K9WMS7B0R0",
};
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}
export { firebase };
