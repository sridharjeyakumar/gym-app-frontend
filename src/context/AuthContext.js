import { createContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AUTH_TOKEN_KEY } from '../api/client';
import {
  login as loginRequest,
  signup as signupRequest,
  fetchCurrentUser,
} from '../api/auth.api';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(AUTH_TOKEN_KEY).then(async (storedToken) => {
      if (storedToken) {
        setToken(storedToken);
        try {
          const { user: storedUser } = await fetchCurrentUser();
          setUser(storedUser);
        } catch {
          await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
          setToken(null);
        }
      }
      setIsLoading(false);
    });
  }, []);

  async function persistSession({ user: nextUser, token: nextToken }) {
    await AsyncStorage.setItem(AUTH_TOKEN_KEY, nextToken);
    setToken(nextToken);
    setUser(nextUser);
  }

  async function login(credentials) {
    const data = await loginRequest(credentials);
    await persistSession(data);
    return data;
  }

  async function signup(details) {
    const data = await signupRequest(details);
    await persistSession(data);
    return data;
  }

  async function logout() {
    await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
    setToken(null);
    setUser(null);
  }

  const value = useMemo(
    () => ({
      user,
      token,
      isLoading,
      isAuthenticated: !!token,
      login,
      signup,
      logout,
    }),
    [user, token, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
