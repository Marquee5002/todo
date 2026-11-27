export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      todos: {
        Row: {
          id: string
          user_id: string
          text: string
          completed: boolean
          created_at: string
          updated_at: string
          due_date: string | null
          priority: string | null
          is_deleted: boolean
        }
        Insert: {
          id?: string
          user_id: string
          text: string
          completed?: boolean
          created_at?: string
          updated_at?: string
          due_date?: string | null
          priority?: string | null
          is_deleted?: boolean
        }
        Update: {
          id?: string
          user_id?: string
          text?: string
          completed?: boolean
          created_at?: string
          updated_at?: string
          due_date?: string | null
          priority?: string | null
          is_deleted?: boolean
        }
      }
      backups: {
        Row: {
          id: string
          user_id: string
          todos: Json
          created_at: string
          note: string | null
        }
        Insert: {
          id?: string
          user_id: string
          todos: Json
          created_at?: string
          note?: string | null
        }
        Update: {
          id?: string
          user_id?: string
          todos?: Json
          created_at?: string
          note?: string | null
        }
      }
    }
  }
}
