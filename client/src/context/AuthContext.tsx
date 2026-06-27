import { useQuery } from "@tanstack/react-query";
import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

import { authService, type AuthResponse } from "../services/auth";
import type { User } from "../types";

type AuthContextValue = {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  setSession: (response: AuthResponse) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState(() => localStorage.getItem("projecthub_token"));
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("projecthub_user");
    return stored ? (JSON.parse(stored) as User) : null;
  });

  const profileQuery = useQuery({
    queryKey: ["profile", token],
    queryFn: authService.profile,
    enabled: Boolean(token),
    retry: false,
  });

  const value = useMemo<AuthContextValue>(
    () => ({
      user: profileQuery.data ?? user,
      token,
      isLoading: profileQuery.isLoading,
      setSession: (response) => {
        localStorage.setItem("projecthub_token", response.access_token);
        localStorage.setItem("projecthub_user", JSON.stringify(response.user));
        setToken(response.access_token);
        setUser(response.user);
      },
      logout: () => {
        localStorage.removeItem("projecthub_token");
        localStorage.removeItem("projecthub_user");
        setToken(null);
        setUser(null);
      },
    }),
    [profileQuery.data, profileQuery.isLoading, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return value;
}
