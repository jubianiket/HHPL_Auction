import React from 'react'
import { createClient } from '@/lib/supabase/server'

export const revalidate = 0

export default async function PlayersPage() {
  const supabase = createClient()
  const { data, error } = await supabase.from('players').select(`
    id,
    name,
    base_price,
    status,
    team_id,
    sold_price,
    created_at,
    updated_at
  `)

  if (error) {
    console.error('Error fetching players:', error)
    return (
      <div className="container mx-auto p-4">
        <h2 className="text-2xl font-bold">Players</h2>
        <p className="text-destructive">Failed to load players: {error.message}</p>
      </div>
    )
  }

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Players</h2>
      <div className="overflow-x-auto">
        <table className="w-full table-auto border-collapse">
          <thead>
            <tr>
              <th className="border px-2 py-1 text-left">ID</th>
              <th className="border px-2 py-1 text-left">Name</th>
              <th className="border px-2 py-1 text-left">Base Price</th>
              <th className="border px-2 py-1 text-left">Status</th>
              <th className="border px-2 py-1 text-left">Team ID</th>
              <th className="border px-2 py-1 text-left">Sold Price</th>
              <th className="border px-2 py-1 text-left">Created At</th>
              <th className="border px-2 py-1 text-left">Updated At</th>
            </tr>
          </thead>
          <tbody>
            {data?.map((p: any) => (
              <tr key={p.id}>
                <td className="border px-2 py-1 font-mono text-sm">{p.id}</td>
                <td className="border px-2 py-1">{p.name}</td>
                <td className="border px-2 py-1">{p.base_price}</td>
                <td className="border px-2 py-1">{p.status}</td>
                <td className="border px-2 py-1 font-mono text-sm">{p.team_id || '-'}</td>
                <td className="border px-2 py-1">{p.sold_price ?? '-'}</td>
                <td className="border px-2 py-1">{p.created_at}</td>
                <td className="border px-2 py-1">{p.updated_at ?? '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
