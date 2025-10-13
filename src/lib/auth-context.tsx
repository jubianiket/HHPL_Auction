"use client";

import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { User as SupabaseUser } from '@supabase/supabase-js';
import { User, UserRole } from '@/lib/types/user';
import { supabase } from '@/lib/supabaseClient';

type AuthContextType = {
  user: SupabaseUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<string | null>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<SupabaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check active sessions and sets the user
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for changes on auth state
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string): Promise<string | null> => {
    let data, error
    try {
      const res = await supabase.auth.signInWithPassword({ email, password })
      data = res.data
      error = res.error
      console.debug('[auth] signIn response', { data, error })
      if (error) {
        console.error('[auth] signIn error', error)
        throw error
      }
    } catch (err) {
      console.error('[auth] signIn threw', err)
      throw err
    }
    // After sign in, try to fetch role from public.user_roles table
    try {
      const userId = data.user?.id;
      if (userId) {
        try {
          const { data: roleData, error: roleError } = await supabase
            .from('user_roles')
            .select('role')
            .eq('user_id', userId)
            .single();
          console.debug('[auth] role lookup', { roleData, roleError })
          const rawRole = (roleData as any)?.role || data.user?.user_metadata?.role;
          const normalized = typeof rawRole === 'string' ? rawRole.trim().toLowerCase() : '';
          if (normalized === 'auctioneer') return 'Auctioneer';
          if (normalized === 'team manager' || normalized === 'team_manager' || normalized === 'manager') return 'Team Manager';
          if (normalized === 'admin' || normalized === 'administrator') return 'Admin';
          return null;
        } catch (roleErr) {
          console.error('[auth] role lookup threw', roleErr)
          const rawRole = data.user?.user_metadata?.role
          const normalized = typeof rawRole === 'string' ? rawRole.trim().toLowerCase() : ''
          if (normalized === 'auctioneer') return 'Auctioneer'
          if (normalized === 'team manager' || normalized === 'team_manager' || normalized === 'manager') return 'Team Manager'
          if (normalized === 'admin' || normalized === 'administrator') return 'Admin'
          return null
        }
      }
    } catch (err) {
      // If role query fails, fallback to metadata-based routing
      const rawRole = data.user?.user_metadata?.role;
      const normalized = typeof rawRole === 'string' ? rawRole.trim().toLowerCase() : '';
      if (normalized === 'auctioneer') return 'Auctioneer';
      if (normalized === 'team manager' || normalized === 'team_manager' || normalized === 'manager') return 'Team Manager';
      if (normalized === 'admin' || normalized === 'administrator') return 'Admin';
      return null;
    }

    return null;
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}