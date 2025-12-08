import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  signInAnonymously, 
  GoogleAuthProvider, 
  signInWithPopup 
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};

// --- DEBUG DE ERRO (Verifique o Console F12 se der tela preta) ---
if (!firebaseConfig.apiKey) {
  console.error("ERRO CRÍTICO: Chaves do Firebase não encontradas!");
  console.error("Verifique se o arquivo .env existe na raiz do projeto e se as variáveis começam com REACT_APP_");
  console.error("Config atual:", firebaseConfig);
}

// Inicializa
let app;
let auth;
let db;
let storage;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
} catch (error) {
  console.error("Erro ao inicializar Firebase:", error);
}

const googleProvider = new GoogleAuthProvider();

export { 
  auth, 
  db, 
  storage, 
  signInAnonymously, 
  signInWithPopup, 
  googleProvider 
};