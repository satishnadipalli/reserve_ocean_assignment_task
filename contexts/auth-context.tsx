"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Simulate loading user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("eventHub_user")
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        console.error("Error parsing saved user:", error)
        localStorage.removeItem("eventHub_user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // I just made it as a very simple singin patteren so that if we really need a real time api call then we can replace this part of the code with an actuall api call
    
    if (email === "demo@eventhub.com" && password === "password") {
      const mockUser: User = {
        id: "1",
        name: "Demo User",
        email: email,
        avatar: "/diverse-user-avatars.png",
      }
      setUser(mockUser)
      localStorage.setItem("eventHub_user", JSON.stringify(mockUser))
      setIsLoading(false)
      return { success: true }
    } else if (password.length < 6) {
      setIsLoading(false)
      return { success: false, error: "Password must be at least 6 characters" }
    } else if (!email.includes("@")) {
      setIsLoading(false)
      return { success: false, error: "Please enter a valid email address" }
    } else {
      setIsLoading(false)
      return { success: false, error: "Invalid email or password. Try demo@eventhub.com / password" }
    }
  }

  const signup = async (
    name: string,
    email: string,
    password: string,
  ): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Simple validation
    if (name.length < 2) {
      setIsLoading(false)
      return { success: false, error: "Name must be at least 2 characters" }
    }
    if (!email.includes("@")) {
      setIsLoading(false)
      return { success: false, error: "Please enter a valid email address" }
    }
    if (password.length < 6) {
      setIsLoading(false)
      return { success: false, error: "Password must be at least 6 characters" }
    }

    // Simulate successful signup
    const mockUser: User = {
      id: Date.now().toString(),
      name: name,
      email: email,
      avatar: "/diverse-user-avatars.png",
    }
    setUser(mockUser)
    localStorage.setItem("eventHub_user", JSON.stringify(mockUser))
    setIsLoading(false)
    return { success: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("eventHub_user")
  }

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
