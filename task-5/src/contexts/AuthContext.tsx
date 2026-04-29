import { createContext, useContext, useState, type ReactNode } from "react";
import type { AuthContextType } from "../types";
// type AuthContextType = {
//   user: string | null;
//   login: (name: string) => void;
//   logout: () => void;
// };

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<string | null>(null);

  const login = (name: string) => {
    setUser(name);
    localStorage.setItem("authUser", name);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("authUser");
  };

  // Load user from localStorage on mount
  if (!user && typeof window !== "undefined") {
    const savedUser = localStorage.getItem("authUser");
    if (savedUser) {
      setUser(savedUser);
    }
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
