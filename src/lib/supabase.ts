import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      students: {
        Row: {
          id: string
          username: string
          password: string
          first_name: string
          last_name: string
          email: string
          phone: string
          program: string
          school: string
          semester: number
          academic_year: string
          enrollment_number: string
          date_of_birth: string
          gender: string
          address: string
          guardian_name: string
          guardian_phone: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          username: string
          password: string
          first_name: string
          last_name: string
          email: string
          phone: string
          program: string
          school: string
          semester: number
          academic_year: string
          enrollment_number: string
          date_of_birth: string
          gender: string
          address: string
          guardian_name: string
          guardian_phone: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          username?: string
          password?: string
          first_name?: string
          last_name?: string
          email?: string
          phone?: string
          program?: string
          school?: string
          semester?: number
          academic_year?: string
          enrollment_number?: string
          date_of_birth?: string
          gender?: string
          address?: string
          guardian_name?: string
          guardian_phone?: string
          created_at?: string
          updated_at?: string
        }
      }
      admin_users: {
        Row: {
          id: string
          username: string
          password: string
          full_name: string
          email: string
          role: string
          permissions: string[]
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          username: string
          password: string
          full_name: string
          email: string
          role?: string
          permissions?: string[]
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          username?: string
          password?: string
          full_name?: string
          email?: string
          role?: string
          permissions?: string[]
          created_at?: string
          updated_at?: string
        }
      }
      attendance_records: {
        Row: {
          id: string
          student_id: string
          subject: string
          date: string
          status: string
          marked_by: string
          notes: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          student_id: string
          subject: string
          date: string
          status: string
          marked_by?: string
          notes?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          student_id?: string
          subject?: string
          date?: string
          status?: string
          marked_by?: string
          notes?: string
          created_at?: string
          updated_at?: string
        }
      }
      subjects: {
        Row: {
          id: string
          subject_code: string
          subject_name: string
          school: string
          program: string
          semester: number
          credits: number
          created_at: string
        }
        Insert: {
          id?: string
          subject_code: string
          subject_name: string
          school: string
          program: string
          semester: number
          credits?: number
          created_at?: string
        }
        Update: {
          id?: string
          subject_code?: string
          subject_name?: string
          school?: string
          program?: string
          semester?: number
          credits?: number
          created_at?: string
        }
      }
    }
  }
}