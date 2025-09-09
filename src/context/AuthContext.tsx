"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { User, AuthResponse, LoginData, SignupData } from "@/types";
import {
  getStoredUser,
  getStoredToken,
  setAuthData,
  clearAuthData,
} from "@/lib/auth";
import api from "@/lib/api";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (data: LoginData) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize auth state from localStorage
    const storedUser = getStoredUser();
    const storedToken = getStoredToken();

    if (storedUser && storedToken) {
      setUser(storedUser);
    }

    setIsLoading(false);
  }, []);

  const login = async (data: LoginData) => {
    try {
      const response = await api.post<AuthResponse>("/auth/login", data);
      const { access_token, user: userData } = response.data;

      setAuthData(access_token, userData);
      setUser(userData);
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Login failed");
    }
  };

  const signup = async (data: SignupData) => {
    try {
      const response = await api.post<AuthResponse>("/auth/signup", data);
      const { user: userData } = response.data;

      setAuthData("", userData);
      setUser(userData);
    } catch (error: any) {
      throw new Error(error.response?.data?.message || "Signup failed");
    }
  };

  const logout = () => {
    clearAuthData();
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
