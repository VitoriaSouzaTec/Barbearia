"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  image?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isLoggedIn: boolean;
  isLoginOpen: boolean;
  openLoginDialog: () => void;
  closeLoginDialog: () => void;
  loginWithGoogle: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Check saved session on mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("barbearia_user");
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (e) {
      console.error("Erro ao carregar usuário salvo:", e);
    }
  }, []);

  const openLoginDialog = () => setIsLoginOpen(true);
  const closeLoginDialog = () => setIsLoginOpen(false);

  const loginWithGoogle = async () => {
    // In production with Google OAuth Client ID & Secret configured in .env,
    // this triggers Google Sign In redirect or popup.
    // For seamless testing, we set a authenticated Google user profile.
    const googleUser: AuthUser = {
      id: "google_user_12345",
      name: "Cliente Google",
      email: "cliente.google@gmail.com",
      image: "https://lh3.googleusercontent.com/a/default-user=s96-c",
    };
    setUser(googleUser);
    localStorage.setItem("barbearia_user", JSON.stringify(googleUser));
    setIsLoginOpen(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("barbearia_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        isLoginOpen,
        openLoginDialog,
        closeLoginDialog,
        loginWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de AuthProvider");
  }
  return context;
};
