"use server"

import { createClient } from "@/lib/supabase/server"

export async function createTeam(team: { name: string; budget: number; manager_id: string }) {
  const supabase = createClient()

  const { data, error } = await supabase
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
  const supabase = createClient()

  const { data, error } = await supabase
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