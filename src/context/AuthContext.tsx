
import {
    useEffect,
    useState,
    type ReactNode,
  } from "react";
  
  import type { Session, User } from "@supabase/supabase-js";
  import { supabase } from "../lib/supabase";
  import { AuthContext } from "./useAuth";
  
  export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [session, setSession] = useState<Session | null>(null);
    const [loading, setLoading] = useState(true);
  
    useEffect(() => {
      let mounted = true;
  
      // Listen for login, logout, and session changes.
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        if (!mounted) return;
  
        setSession(session);
        setUser(session?.user ?? null);
        setLoading(false);
      });
  
      // Restore an existing session on application startup.
      supabase.auth.getSession().then(({ data, error }) => {
        if (!mounted) return;
  
        if (error) {
          console.error("Unable to restore session:", error);
        }
  
        setSession(data.session);
        setUser(data.session?.user ?? null);
        setLoading(false);
      });
  
      return () => {
        mounted = false;
        subscription.unsubscribe();
      };
    }, []);
  
    return (
      <AuthContext.Provider value={{ user, session, loading }}>
        {children}
      </AuthContext.Provider>
    );
  }
  