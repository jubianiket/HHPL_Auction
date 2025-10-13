"use server"

import { createClient } from "@/lib/supabase/server"
import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '@/lib/types/database'

export async function createTeam(team: { name: string; budget: number; manager_id: string }) {
  const supabase = createClient() as SupabaseClient<Database>
  const sb = supabase as any

  // Get current user and their role from public.user_roles
  const { data: authData } = await supabase.auth.getUser()
  const currentUserId = authData?.user?.id

  if (!currentUserId) throw new Error('Unauthorized')

  const { data: roleRow } = await supabase.from('user_roles').select('role').eq('user_id', currentUserId).single()
  const role = (roleRow as any)?.role as string | undefined

  // Authorization rules:
  // - Admin can create any team
  // - Team Manager can create a team only for themselves (manager_id === currentUserId)
  if (role !== 'Admin' && role !== 'admin') {
    if (role === 'Team Manager') {
      if (team.manager_id !== currentUserId) {
        throw new Error('Forbidden: cannot create a team for another manager')
      }
    } else {
      throw new Error('Forbidden: insufficient permissions to create team')
    }
  }

  // use untyped client for DB write to avoid typing mismatch
  const { data, error } = await sb
    .from("teams")
    .insert([{
      ...team,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }])
    .select()
    .single()

  if (error) {
    throw new Error(error.message)
  }

  return data
}

export async function updateTeam(
  id: string,
  team: { name: string; budget: number }
) {
  const supabase = createClient() as SupabaseClient<Database>
  const sb = supabase as any

  // Get current user and role
  const { data: authData } = await supabase.auth.getUser()
  const currentUserId = authData?.user?.id
  if (!currentUserId) throw new Error('Unauthorized')

  const { data: roleRow } = await supabase.from('user_roles').select('role').eq('user_id', currentUserId).single()
  const role = (roleRow as any)?.role as string | undefined

  // If not Admin, only manager of the team can update
  if (!(role === 'Admin' || role === 'admin')) {
    const { data: existingTeam } = await supabase.from('teams').select('manager_id').eq('id', id).single()
    const managerId = (existingTeam as any)?.manager_id
    if (managerId !== currentUserId) {
      throw new Error('Forbidden: insufficient permissions to update this team')
    }
  }

  const { data, error } = await sb
    .from("teams")
    .update(team)
    .eq("id", id)
    .select()
    .single()

  if (error) {
    throw new Error(error.message)
  }

  return data
}