"use server"

import { createClient } from "@/lib/supabase/server"

export async function createPlayer(player: {
  name: string
  base_price: number
  status?: string
}) {
  const supabase = createClient()

  const { data, error } = await supabase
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
  const supabase = createClient()

  const { data, error } = await supabase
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