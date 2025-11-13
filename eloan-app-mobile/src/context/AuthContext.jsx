import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import api from '../api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const token = await AsyncStorage.getItem('token');
        if (token) {
          // Optionally fetch user profile
          const res = await api.get('/users/me');
          setUser(res.data.user || null);
        }
      } catch (err) {
        // ignore
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const signIn = async (credentials) => {
    const res = await api.post('/auth/login', credentials);
    const token = res.data.token;
    if (token) {
      await AsyncStorage.setItem('token', token);
      // fetch user
      const profile = await api.get('/users/me');
      setUser(profile.data.user || null);
    }
    return res;
  };

  const signOut = async () => {
    await AsyncStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
