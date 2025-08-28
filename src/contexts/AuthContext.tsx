'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { User } from '@supabase/supabase-js'
import { AuthService } from '@/lib/auth'
import { Paciente } from '@/lib/supabase'

interface AuthContextType {
  user: User | null
  profile: Paciente | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ user: User | null; error: any }>
  signUp: (email: string, password: string, name: string) => Promise<{ user: User | null; error: any }>
  signInWithGoogle: () => Promise<{ error: any }>
  signOut: () => Promise<void>
  updateProfile: (updates: { nome?: string; telefone?: string }) => Promise<{ error: any }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Paciente | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      const currentUser = await AuthService.getCurrentUser()
      setUser(currentUser)
      
      if (currentUser) {
        // Fetch user profile
        const { data: profileData } = await AuthService.getUserProfile(currentUser.id)
        setProfile(profileData)
      }
      
      setLoading(false)
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = AuthService.onAuthStateChange(async (user) => {
      setUser(user)
      
      if (user) {
        // Fetch user profile when user signs in
        const { data: profileData } = await AuthService.getUserProfile(user.id)
        setProfile(profileData)
      } else {
        setProfile(null)
      }
      
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signIn = async (email: string, password: string) => {
    setLoading(true)
    const result = await AuthService.signIn(email, password)
    setLoading(false)
    return result
  }

  const signUp = async (email: string, password: string, name: string) => {
    setLoading(true)
    const result = await AuthService.signUp(email, password, name)
    setLoading(false)
    return result
  }

  const signInWithGoogle = async () => {
    setLoading(true)
    const result = await AuthService.signInWithGoogle()
    setLoading(false)
    return result
  }

  const signOut = async () => {
    setLoading(true)
    await AuthService.signOut()
    setUser(null)
    setProfile(null)
    setLoading(false)
  }

  const updateProfile = async (updates: { nome?: string; telefone?: string }) => {
    if (!user) return { error: 'No user logged in' }
    
    const result = await AuthService.updateProfile(user.id, updates)
    
    if (!result.error) {
      // Refresh profile data
      const { data: profileData } = await AuthService.getUserProfile(user.id)
      setProfile(profileData)
    }
    
    return result
  }

  const value = {
    user,
    profile,
    loading,
    signIn,
    signUp,
    signInWithGoogle,
    signOut,
    updateProfile
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

// Hook for protecting routes
export function useRequireAuth() {
  const { user, loading } = useAuth()
  
  useEffect(() => {
    if (!loading && !user) {
      window.location.href = '/login'
    }
  }, [user, loading])
  
  return { user, loading }
}