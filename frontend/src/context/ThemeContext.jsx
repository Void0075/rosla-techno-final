// ============= THEME CONTEXT =============
// Manages dark/light mode theme across the application

import { createContext, useContext, useEffect, useState } from 'react'

// Create context for theme state
const ThemeContext = createContext()

// ============= THEME PROVIDER =============
// Provides theme state and toggle function to all components

export function ThemeProvider({ children }) {
  // Initialize theme from localStorage or system preference
  const [isDark, setIsDark] = useState(() => {
    // Check if user has saved preference
    const saved = localStorage.getItem('theme')
    if (saved) {
      return saved === 'dark'
    }
    // Fall back to system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  // Apply theme changes to HTML element and save to localStorage
  useEffect(() => {
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark') // Enable dark mode
      localStorage.setItem('theme', 'dark')
    } else {
      root.classList.remove('dark') // Enable light mode
      localStorage.setItem('theme', 'light')
    }
  }, [isDark])

  // Toggle between dark and light mode
  const toggleTheme = () => setIsDark(!isDark)

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

// ============= THEME HOOK =============
// Custom hook to access theme state in components

export function useTheme() {
  const context = useContext(ThemeContext)
  
  // Ensure hook is used within provider
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  
  return context
}

