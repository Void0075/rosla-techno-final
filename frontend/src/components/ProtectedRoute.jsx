// ============= PROTECTED ROUTE COMPONENT =============
// Controls access to routes based on authentication status

import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useAuth } from '../hooks/useAuth.jsx'

/**
 * Protects routes by checking authentication status
 * @param {boolean} requireAuth - If true, requires user to be logged in
 *                                If false, redirects logged-in users away
 */
export function ProtectedRoute({ children, requireAuth = true }) {
  const navigate = useNavigate()
  const { isAuthenticated, loading } = useAuth()

  // Handle redirects based on authentication status
  useEffect(() => {
    // Wait for auth check to complete
    if (loading) return

    // Redirect to login if authentication is required but user is not logged in
    if (requireAuth && !isAuthenticated) {
      navigate('/login', { replace: true })
    } 
    // Redirect to dashboard if user is logged in but trying to access public pages
    else if (!requireAuth && isAuthenticated) {
      navigate('/dashboard', { replace: true })
    }
  }, [isAuthenticated, loading, requireAuth, navigate])

  // Show loading spinner while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen pt-20 bg-linear-to-br from-slate-50 via-green-50/30 to-emerald-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading...</p>
        </div>
      </div>
    )
  }

  // Render child components if auth check passes
  return children
}

export default ProtectedRoute

