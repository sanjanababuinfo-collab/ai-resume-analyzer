import { createContext, useContext, useEffect, useMemo, useState } from "react";

interface AuthState {
  isAuthenticated: boolean;
  userEmail: string;
}

interface AuthContextValue extends AuthState {
  login: (email: string) => void;
  logout: () => void;
  register: (name: string, email: string) => void;
}

const AUTH_KEY = "ai-resume-auth";

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function getInitialAuth(): AuthState {
  if (typeof window === "undefined") {
    return { isAuthenticated: false, userEmail: "" };
  }

  const stored = window.localStorage.getItem(AUTH_KEY);
  if (!stored) {
    return { isAuthenticated: false, userEmail: "" };
  }

  try {
    return JSON.parse(stored) as AuthState;
  } catch {
    return { isAuthenticated: false, userEmail: "" };
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [auth, setAuth] = useState<AuthState>(getInitialAuth);

  useEffect(() => {
    window.localStorage.setItem(AUTH_KEY, JSON.stringify(auth));
  }, [auth]);

  const value = useMemo(
    () => ({
      ...auth,
      login: (email: string) => setAuth({ isAuthenticated: true, userEmail: email }),
      logout: () => setAuth({ isAuthenticated: false, userEmail: "" }),
      register: (name: string, email: string) => setAuth({ isAuthenticated: true, userEmail: email }),
    }),
    [auth]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
