"use server"

import { createClient } from "@/lib/supabase/server"
import type { SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '@/lib/types/database'

export async function createPlayer(player: {
  name: string
  base_price: number
  status?: string
}) {
  const supabase = createClient() as SupabaseClient<Database>
  const sb = supabase as any

  // Get current user and role
  const { data: authData } = await supabase.auth.getUser()
  const currentUserId = authData?.user?.id
  if (!currentUserId) throw new Error('Unauthorized')

  const { data: roleRow } = await supabase.from('user_roles').select('role').eq('user_id', currentUserId).single()
  const role = (roleRow as any)?.role as string | undefined

  // Only Auctioneer or Admin can create players
  if (!(role === 'Auctioneer' || role === 'Auctioneer' || role === 'Admin' || role === 'admin')) {
    throw new Error('Forbidden: insufficient permissions to create players')
  }

  const { data, error } = await sb
    .from("players")
    .insert([{
      ...player,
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

export async function updatePlayer(
  id: string,
  player: {
    name: string
    base_price: number
    status?: string
    team_id?: string | null
    sold_price?: number | null
  }
) {
  const supabase = createClient() as SupabaseClient<Database>
  const sb = supabase as any

  // Get current user and role
  const { data: authData } = await supabase.auth.getUser()
  const currentUserId = authData?.user?.id
  if (!currentUserId) throw new Error('Unauthorized')

  const { data: roleRow } = await supabase.from('user_roles').select('role').eq('user_id', currentUserId).single()
  const role = (roleRow as any)?.role as string | undefined

  // Only Auctioneer or Admin can update player details
  if (!(role === 'Auctioneer' || role === 'Admin' || role === 'admin')) {
    throw new Error('Forbidden: insufficient permissions to update players')
  }

  const { data, error } = await sb
    .from("players")
    .update(player)
    .eq("id", id)
    .select()
    .single()

  if (error) {
    throw new Error(error.message)
  }

  return data
}