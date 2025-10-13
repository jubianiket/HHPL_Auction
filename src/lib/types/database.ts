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
      users: {
        Row: {
          id: string
          email: string | null
          username: string | null
          updated_at: string | null
        }
        Insert: {
          id?: string
          email?: string | null
          username?: string | null
          updated_at?: string | null
        }
        Update: {
          id?: string
          email?: string | null
          username?: string | null
          updated_at?: string | null
        }
      }
      user_roles: {
        Row: {
          user_id: string
          role: string | null
        }
        Insert: {
          user_id: string
          role?: string | null
        }
        Update: {
          user_id?: string
          role?: string | null
        }
      }
    }
  }
}