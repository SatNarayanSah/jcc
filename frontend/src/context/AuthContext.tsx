"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { apiClient, User as ApiUser, LoginRequest } from "@/lib/api";

interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  mobile?: string;
  profilePhoto?: string;
  mustChangePassword?: boolean;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
  logout: () => Promise<void>;
  error: string | null;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // Initialize auth state on mount
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        if (apiClient.isAuthenticated()) {
          const profile = await apiClient.getProfile();
          setUser({
            id: profile.id,
            username: profile.username,
            email: profile.email,
            role: profile.role,
            mobile: profile.mobile,
            profilePhoto: profile.profilePhoto,
            mustChangePassword: profile.mustChangePassword,
          });
        }
      } catch (err) {
        // Token expired or invalid - clear auth
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    if (typeof window !== "undefined") {
      initializeAuth();
    }
  }, []);

  const login = async (credentials: LoginRequest) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiClient.login(credentials);
      setUser({
        id: response.user.id,
        username: response.user.username,
        email: response.user.email,
        role: response.user.role,
        mobile: response.user.mobile,
        profilePhoto: response.user.profilePhoto,
        mustChangePassword: response.user.mustChangePassword,
      });
      if (response.user.mustChangePassword) {
        router.push("/change-password");
      } else {
        router.push(`/dashboard`);
      }
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Login failed";
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const changePassword = async (currentPassword: string, newPassword: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiClient.changePassword(currentPassword, newPassword);
      setUser({
        id: response.user.id,
        username: response.user.username,
        email: response.user.email,
        role: response.user.role,
        mobile: response.user.mobile,
        profilePhoto: response.user.profilePhoto,
        mustChangePassword: response.user.mustChangePassword,
      });
      router.push("/dashboard");
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : "Failed to change password";
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await apiClient.logout();
      setUser(null);
      router.push("/");
    } catch (err) {
      // Even if logout API fails, clear the local state
      setUser(null);
      router.push("/");
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => setError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        changePassword,
        logout,
        error,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
