import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
getDatabase,
ref,
push,
set,
onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyBPZ8GHRmIi3mFGFd0ja26TNk1uFYC54bY",
  authDomain: "haiti-8b244.firebaseapp.com",
  projectId: "haiti-8b244",
  storageBucket: "haiti-8b244.firebasestorage.app",
  messagingSenderId: "74205067551",
  appId: "1:74205067551:web:711930ff83fba65f64582a"
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);

export {
ref,
push,
set,
onValue
};