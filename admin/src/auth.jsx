import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, clearToken, getToken, saveToken, setUnauthorizedHandler } from './services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const signOut = useCallback(() => {
    clearToken();
    setUser(null);
  }, []);

  useEffect(() => {
    setUnauthorizedHandler(signOut);
    if (!getToken()) {
      setIsLoaded(true);
      return;
    }
    api.auth
      .me()
      .then((res) => setUser(res.data))
      .catch(() => {})
      .finally(() => setIsLoaded(true));
  }, [signOut]);

  const signIn = async (email, password) => {
    const res = await api.auth.login({ email, password });
    saveToken(res.token);
    setUser(res.data);
  };

  return (
    <AuthContext.Provider value={{ user, isLoaded, isSignedIn: Boolean(user), signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
