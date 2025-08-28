import { supabase } from './supabase'
import { AuthError, User } from '@supabase/supabase-js'

export interface AuthResponse {
  user: User | null
  error: AuthError | null
}

export class AuthService {
  
  // Sign up with email and password
  static async signUp(email: string, password: string, name: string): Promise<AuthResponse> {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: name
          }
        }
      })

      if (error) {
        return { user: null, error }
      }

      // Create user profile in our custom table
      if (data.user) {
        await this.createUserProfile(data.user.id, name, email)
      }

      return { user: data.user, error: null }
    } catch (error) {
      return { user: null, error: error as AuthError }
    }
  }

  // Sign in with email and password
  static async signIn(email: string, password: string): Promise<AuthResponse> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      return { user: data.user, error }
    } catch (error) {
      return { user: null, error: error as AuthError }
    }
  }

  // Sign in with Google OAuth
  static async signInWithGoogle(): Promise<{ error: AuthError | null }> {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`
        }
      })
      
      return { error }
    } catch (error) {
      return { error: error as AuthError }
    }
  }

  // Sign out
  static async signOut(): Promise<{ error: AuthError | null }> {
    try {
      const { error } = await supabase.auth.signOut()
      return { error }
    } catch (error) {
      return { error: error as AuthError }
    }
  }

  // Get current user
  static async getCurrentUser(): Promise<User | null> {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      return user
    } catch (error) {
      console.error('Error getting current user:', error)
      return null
    }
  }

  // Reset password
  static async resetPassword(email: string): Promise<{ error: AuthError | null }> {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset-password`
      })
      
      return { error }
    } catch (error) {
      return { error: error as AuthError }
    }
  }

  // Update password
  static async updatePassword(newPassword: string): Promise<{ error: AuthError | null }> {
    try {
      const { error } = await supabase.auth.updateUser({
        password: newPassword
      })
      
      return { error }
    } catch (error) {
      return { error: error as AuthError }
    }
  }

  // Create user profile in our custom table
  private static async createUserProfile(userId: string, name: string, email: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('pacientes')
        .insert([
          {
            id: userId,
            nome: name,
            email: email,
            login_google: false
          }
        ])

      if (error) {
        console.error('Error creating user profile:', error)
      }
    } catch (error) {
      console.error('Error creating user profile:', error)
    }
  }

  // Update user profile
  static async updateProfile(userId: string, updates: { nome?: string; telefone?: string }): Promise<{ error: any }> {
    try {
      const { error } = await supabase
        .from('pacientes')
        .update(updates)
        .eq('id', userId)

      return { error }
    } catch (error) {
      return { error }
    }
  }

  // Get user profile from our custom table
  static async getUserProfile(userId: string) {
    try {
      const { data, error } = await supabase
        .from('pacientes')
        .select('*')
        .eq('id', userId)
        .single()

      return { data, error }
    } catch (error) {
      return { data: null, error }
    }
  }

  // Listen to auth state changes
  static onAuthStateChange(callback: (user: User | null) => void) {
    return supabase.auth.onAuthStateChange((event, session) => {
      callback(session?.user ?? null)
    })
  }
}