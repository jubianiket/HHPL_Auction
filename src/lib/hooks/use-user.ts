import { useEffect, useState } from "react"
import { supabase } from "@/lib/supabaseClient"

export type User = {
  id: string
  email?: string
  role?: string
}

export function useUser() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getUser = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession()

        if (error) {
          throw error
        }

        if (session?.user) {
          // Attempt to get role from public.user_roles; fallback to metadata
          const { data: roleData, error: roleError } = await supabase
            .from('user_roles')
            .select('role')
            .eq('user_id', session.user.id)
            .single()

          if (roleError && roleError.code !== 'PGRST116') {
            console.warn('Error fetching user role:', roleError)
          }

          const dbRole = (roleData as any)?.role as string | undefined;
          const metaRole = (session.user.user_metadata as any)?.role as string | undefined;

          const rawRole = dbRole || metaRole || undefined;

          // Map raw role to canonical display role
          const displayRole = (() => {
            if (!rawRole) return undefined;
            const r = rawRole.toString().trim().toLowerCase();
            if (r === 'admin' || r === 'administrator') return 'Admin';
            if (r === 'auctioneer') return 'Auctioneer';
            if (r === 'team manager' || r === 'team_manager' || r === 'manager') return 'Team Manager';
            return 'Team Manager';
          })();

          setUser({
            id: session.user.id,
            email: session.user.email || undefined,
            role: displayRole || undefined,
          })
        } else {
          setUser(null)
        }
      } catch (error) {
        console.error("Error getting user:", error)
        setUser(null)
      } finally {
        setLoading(false)
      }
    }

    getUser()
  }, [])

  return { user, loading }
}