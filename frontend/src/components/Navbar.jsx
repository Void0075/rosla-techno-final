// ============= NAVIGATION BAR =============
// Top navigation with auth status, theme toggle, and mobile menu

import { Link, useNavigate } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'
import { useState, useCallback, memo } from 'react'
import { useAuth } from '../hooks/useAuth.jsx'

function Navbar() {
  const { isDark, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { isAuthenticated, logout } = useAuth()

  // Log out user and redirect to home
  const handleLogout = useCallback(() => {
    logout()
    setIsMenuOpen(false)
    navigate('/')
  }, [logout, navigate])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border-b border-slate-200/50 dark:border-slate-700/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          {isAuthenticated ? (
            <div className="flex items-center group cursor-default">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 bg-linear-to-br from-green-500 via-emerald-500 to-teal-500 rounded-lg flex items-center justify-center shadow-md shadow-green-500/20">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <span className="text-xl font-bold bg-linear-to-r from-green-600 via-emerald-600 to-teal-600 dark:from-green-400 dark:via-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
                  Rosla Technology
                </span>
              </div>
            </div>
          ) : (
            <Link to="/" className="flex items-center group">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 bg-linear-to-br from-green-500 via-emerald-500 to-teal-500 rounded-lg flex items-center justify-center shadow-md shadow-green-500/20">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <span className="text-xl font-bold bg-linear-to-r from-green-600 via-emerald-600 to-teal-600 dark:from-green-400 dark:via-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
                  Rosla Technology
                </span>
              </div>
            </Link>
          )}

          {/* Desktop navigation */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <>
                {/* Authenticated links */}
                <Link to="/dashboard">
                  <button className="px-5 py-2 text-slate-700 dark:text-slate-300 font-semibold hover:text-green-600 dark:hover:text-green-400 transition-all duration-200">
                    Dashboard
                  </button>
                </Link>

                <Link to="/analytics">
                  <button className="px-5 py-2 text-slate-700 dark:text-slate-300 font-semibold hover:text-green-600 dark:hover:text-green-400 transition-all duration-200">
                    Analytics
                  </button>
                </Link>

                {/* Logout button */}
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-semibold rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-all duration-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                {/* Unauthenticated links */}
                <Link to="/signup">
                  <button className="px-5 py-2 text-slate-700 dark:text-slate-300 font-semibold hover:text-green-600 dark:hover:text-green-400 transition-all duration-200">
                    Sign Up
                  </button>
                </Link>

                <Link to="/login">
                  <button className="px-5 py-2 bg-linear-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold rounded-lg shadow-md shadow-green-500/25 hover:shadow-lg hover:shadow-green-500/40 transition-all duration-300">
                    Login
                  </button>
                </Link>
              </>
            )}

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-200"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-3">
            {isAuthenticated ? (
              <>
                {/* Authenticated mobile menu */}
                <Link to="/dashboard" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full px-4 py-2.5 text-left text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                    Dashboard
                  </button>
                </Link>

                <Link to="/analytics" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full px-4 py-2.5 text-left text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                    Analytics
                  </button>
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2.5 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-semibold rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                {/* Unauthenticated mobile menu */}
                <Link to="/signup" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full px-4 py-2.5 text-left text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                    Sign Up
                  </button>
                </Link>

                <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                  <button className="w-full px-4 py-2.5 bg-linear-to-r from-green-600 to-emerald-600 text-white font-semibold rounded-lg shadow-md">
                    Login
                  </button>
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

export default memo(Navbar)
