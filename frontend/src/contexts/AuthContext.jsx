import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  auth, 
  signInAnonymously, 
  signInWithPopup, 
  googleProvider 
} from '../services/firebase';
import { onAuthStateChanged, updateProfile } from 'firebase/auth';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  // Começa carregando, mas vamos limitar esse tempo
  const [loading, setLoading] = useState(true);
  const [nickname, setNickname] = useState('');

  useEffect(() => {
    let mounted = true;

    // 1. TIMEOUT DE SEGURANÇA
    // Se o Firebase demorar mais de 2 segundos, a gente libera a tela
    // (O usuário vai ver a tela como deslogado, e quando o Firebase responder, ele loga sozinho)
    const safetyTimer = setTimeout(() => {
        if (mounted) {
            console.warn("Firebase demorou a responder. Liberando app...");
            setLoading(false);
        }
    }, 2000);

    // 2. ESCUTA O FIREBASE
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (mounted) {
          setUser(currentUser);
          if (currentUser?.displayName) {
            setNickname(currentUser.displayName);
          }
          // Se o Firebase respondeu, cancela o timer e libera a tela
          clearTimeout(safetyTimer);
          setLoading(false);
      }
    });

    return () => {
        mounted = false;
        clearTimeout(safetyTimer);
        unsubscribe();
    };
  }, []);

  const loginAnonymouslyHandler = async (name) => {
    try {
      const result = await signInAnonymously(auth);
      await updateProfile(result.user, { displayName: name });
      setNickname(name);
      return result.user;
    } catch (error) {
      console.error("Erro no login anônimo:", error);
      throw error;
    }
  };

  const loginWithGoogleHandler = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user.displayName) {
          setNickname(result.user.displayName);
      }
      return result.user;
    } catch (error) {
      console.error("Erro no login Google:", error);
      throw error;
    }
  };

  const value = {
    user,
    nickname,
    setNickname,
    loginAnonymously: loginAnonymouslyHandler,
    loginWithGoogle: loginWithGoogleHandler,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {/* Se estiver carregando, mostra um spinner simples em vez de tela preta */}
      {loading ? (
          <div className="min-h-screen bg-[#050505] flex items-center justify-center">
              <div className="flex flex-col items-center gap-4">
                  <div className="w-12 h-12 border-4 border-[#b91c1c] border-t-transparent rounded-full animate-spin"></div>
                  <p className="text-gray-500 text-sm animate-pulse">Conectando ao sistema...</p>
              </div>
          </div>
      ) : (
          children
      )}
    </AuthContext.Provider>
  );
};