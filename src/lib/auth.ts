import { User } from "@/types";

// Auth utility functions
export const getStoredUser = (): User | null => {
  if (typeof window === "undefined") return null;

  const userStr = localStorage.getItem("user");
  if (!userStr) return null;

  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
};

export const getStoredToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("access_token");
};

export const setAuthData = (token: string, user: User) => {
  localStorage.setItem("access_token", token);
  localStorage.setItem("user", JSON.stringify(user));
};

export const clearAuthData = () => {
  localStorage.removeItem("access_token");
  localStorage.removeItem("user");
};

export const isAdmin = (user: User | null): boolean => {
  return user?.role === "ADMIN";
};

export const isAuthenticated = (): boolean => {
  return !!getStoredToken() && !!getStoredUser();
};
