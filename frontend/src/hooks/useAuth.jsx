// ============= AUTHENTICATION HOOK =============
// Manages user authentication state and API calls

import { useState, useEffect, createContext, useContext } from 'react'
import axios from 'axios'

// Create context for authentication state
const AuthContext = createContext(null)

// ============= API CONFIGURATION =============

// Base URL for API requests (from env or default)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Configure axios client with default settings
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 second timeout
  headers: {
    'Content-Type': 'application/json'
  }
})

// ============= REQUEST INTERCEPTOR =============
// Automatically add JWT token to all requests

apiClient.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem('token')
    if (token) {
      // Add token to Authorization header
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// ============= RESPONSE INTERCEPTOR =============
// Handle responses and errors globally

apiClient.interceptors.response.use(
  (response) => {
    // Return only the data portion of response
    return response.data
  },
  (error) => {
    // Extract error message
    const message = error.response?.data?.message || error.message || 'Something went wrong'
    
    // Handle 401 Unauthorized - redirect to login
    if (error.response?.status === 401) {
      // Don't redirect if already on login/signup pages
      if (!window.location.pathname.includes('/login') && !window.location.pathname.includes('/signup')) {
        localStorage.removeItem('token')
        window.location.href = '/login'
      }
    }

    return Promise.reject(new Error(message))
  }
)

// API endpoints for authentication
const AUTH_ENDPOINTS = {
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  ME: '/auth/me'
}

// ============= AUTH PROVIDER =============
// Provides authentication state and functions to entire app

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null) // Current user object
  const [loading, setLoading] = useState(true) // Auth check in progress
  const [error, setError] = useState(null) // Auth error messages

  // Check if user is already logged in when app loads
  useEffect(() => {
    checkAuth()
  }, [])

  // Verify stored token and fetch user data
  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('token')
      if (token) {
        // Fetch user data using stored token
        const response = await apiClient.get(AUTH_ENDPOINTS.ME)
        setUser(response.data.user)
      }
    } catch (err) {
      // Token is invalid or expired, remove it
      localStorage.removeItem('token')
    } finally {
      setLoading(false)
    }
  }

  // ============= LOGIN =============
  // Authenticates user with email and password
  
  const login = async (email, password) => {
    try {
      setError(null)
      const response = await apiClient.post(AUTH_ENDPOINTS.LOGIN, {
        email,
        password
      })
      
      // Store JWT token
      if (response.token) {
        localStorage.setItem('token', response.token)
      }
      
      // Set user in state
      setUser(response.data.user)
      return response
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  // ============= REGISTER =============
  // Creates new user account
  
  const register = async (userData) => {
    try {
      setError(null)
      const response = await apiClient.post(AUTH_ENDPOINTS.REGISTER, userData)
      
      // Store JWT token
      if (response.token) {
        localStorage.setItem('token', response.token)
      }
      
      // Set user in state
      setUser(response.data.user)
      return response
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  // ============= LOGOUT =============
  // Clears user session and token
  
  const logout = () => {
    localStorage.removeItem('token')
    setUser(null)
  }

  // Provide auth state and functions to all children
  const value = {
    user,                      // Current user object
    loading,                   // Loading state
    error,                     // Error messages
    login,                     // Login function
    register,                  // Register function
    logout,                    // Logout function
    isAuthenticated: !!user    // Boolean auth status
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// ============= USE AUTH HOOK =============
// Custom hook to access authentication in components

export function useAuth() {
  const context = useContext(AuthContext)
  
  // Ensure hook is used within provider
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  
  return context
}




