import { router } from "expo-router";
import React, { createContext, useContext, useState, ReactNode } from "react";
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';

type AuthContextType = {
  isLoggedIn: boolean;
  setIsLoggedIn: (value: boolean) => void;
  login: (accessToken: string, refreshToken: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  


  const login = async (jwtToken: string, username: string) => {
    setIsLoggedIn(true);
    SecureStore.setItemAsync('jwtToken', jwtToken);
    AsyncStorage.setItem('username', username);

    router.push('/'); // Redirect to home after login
};


  const logout = () => {
    setIsLoggedIn(false);
    SecureStore.deleteItemAsync('jwtToken');
    AsyncStorage.removeItem('username');

    router.replace('/login'); // Redirect to login after logout
  };

  return (
    <AuthContext.Provider
      value={{ isLoggedIn,setIsLoggedIn, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}