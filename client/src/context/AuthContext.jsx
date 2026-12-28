import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api, setUnauthorizedHandler } from '@/services/adminApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const signOut = useCallback(async () => {
    await api.auth.logout().catch(() => {});
    setUser(null);
  }, []);

  useEffect(() => {
    // The login itself is an httpOnly cookie that scripts cannot read; ask the server who is signed in
    setUnauthorizedHandler(() => setUser(null));
    api.auth
      .me()
      .then((res) => setUser(res.data))
      .catch(() => {})
      .finally(() => setIsLoaded(true));
  }, []);

  const signIn = async (email, password) => {
    const res = await api.auth.login({ email, password });
    setUser(res.data);
  };

  return (
    <AuthContext.Provider value={{ user, isLoaded, isSignedIn: Boolean(user), signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
