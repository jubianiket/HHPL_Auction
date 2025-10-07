export interface Database {
  public: {
    Tables: {
      teams: {
        Row: {
          id: string
          name: string
          budget: number
          manager_id: string
          created_at: string
          updated_at: string | null
        }
        Insert: {
          id?: string
          name: string
          budget: number
          manager_id: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          budget?: number
          manager_id?: string
          created_at?: string
          updated_at?: string
        }
      }
      players: {
        Row: {
          id: string
          name: string
          base_price: number
          status: string | null
          team_id: string | null
          sold_price: number | null
          created_at: string
          updated_at: string | null
        }
        Insert: {
          id?: string
          name: string
          base_price: number
          status?: string | null
          team_id?: string | null
          sold_price?: number | null
          created_at?: string
          updated_at?: string | null
        }
        Update: {
          id?: string
          name?: string
          base_price?: number
          status?: string | null
          team_id?: string | null
          sold_price?: number | null
          created_at?: string
          updated_at?: string | null
        }
      }
    }
  }
}