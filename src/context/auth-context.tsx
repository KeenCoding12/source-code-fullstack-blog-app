import type { User } from "@supabase/supabase-js";
import { createContext, useContext } from "react";
import { supabase } from "../utils/supabase";
import { useEffect, useState } from "react";

interface AuthContextProps {
  user: User | null;
  signInWithGoogle: () => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then((response) => {
      const session = response.data.session;
      setUser(session?.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
    });

    // clearn up
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signInWithGoogle = () => {
    supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/` },
    });
  };
  const signOut = () => {
    supabase.auth.signOut();
  };

  return (
    <AuthContext value={{ user, signInWithGoogle, signOut }}>
      {children}
    </AuthContext>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used with in AuthProvider");
  }
  return context;
};
