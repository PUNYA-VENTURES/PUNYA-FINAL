import { useEffect, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";

import { supabase } from "@/lib/supabase";

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const initializeAuth = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (!mounted) return;
      setSession(data.session);
      setUser(data.session?.user ?? null);
      setIsLoading(false);
      if (error) setError(error.message);
    };

    initializeAuth();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_, session) => {
      if (!mounted) return;
      setSession(session);
      setUser(session?.user ?? null);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const signInWithGoogle = async () => {
    setIsLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.href },
    });

    setIsLoading(false);
    if (error) {
      setError(error.message);
      return error.message;
    }

    return null;
  };

  const signInWithEmail = async (email: string) => {
    setIsLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithOtp({ email });

    setIsLoading(false);
    if (error) {
      setError(error.message);
      return error.message;
    }

    return null;
  };

  const signInWithPhone = async (phone: string) => {
    setIsLoading(true);
    setError(null);

    const { error } = await supabase.auth.signInWithOtp({ phone });

    setIsLoading(false);
    if (error) {
      setError(error.message);
      return error.message;
    }

    return null;
  };

  const signOut = async () => {
    setIsLoading(true);
    setError(null);

    const { error } = await supabase.auth.signOut();

    setIsLoading(false);
    if (error) {
      setError(error.message);
      return error.message;
    }

    setUser(null);
    setSession(null);
    return null;
  };

  return {
    user,
    session,
    isAuthenticated: Boolean(user),
    isLoading,
    error,
    signInWithGoogle,
    signInWithEmail,
    signInWithPhone,
    signOut,
  };
}
