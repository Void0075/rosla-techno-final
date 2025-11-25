// ============= MAIN APP COMPONENT =============
// Sets up routing, providers, and lazy-loaded pages

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { ThemeProvider } from './context/ThemeContext'
import { AuthProvider } from './hooks/useAuth.jsx'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'

// ============= LAZY LOADED PAGES =============
// Pages are loaded on-demand for better performance

const LandingPage = lazy(() => import('./pages/LandingPage'))
const Login = lazy(() => import('./pages/Login'))
const SignUp = lazy(() => import('./pages/SignUp'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Analytics = lazy(() => import('./pages/Analytics'))
const Terms = lazy(() => import('./pages/Terms'))

// ============= LOADING FALLBACK =============
// Displays while lazy-loaded components are being fetched

function LoadingFallback() {
  return (
    <div className="min-h-screen pt-20 bg-gradient-to-br from-slate-50 via-green-50/30 to-emerald-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
        <p className="text-slate-600 dark:text-slate-400">Loading...</p>
      </div>
    </div>
  )
}

function App() {
  return (
    // Theme provider wraps entire app for dark/light mode
    <ThemeProvider>
      {/* Auth provider manages authentication state */}
      <AuthProvider>
        {/* Router enables navigation between pages */}
        <Router>
          <div className="min-h-screen bg-white dark:bg-slate-900 transition-colors duration-300">
            {/* Navigation bar appears on all pages */}
            <Navbar />
            
            {/* Suspense shows fallback while pages load */}
            <Suspense fallback={<LoadingFallback />}>
              <Routes>
                {/* Public routes - redirect to dashboard if logged in */}
                <Route path="/" element={<ProtectedRoute requireAuth={false}><LandingPage /></ProtectedRoute>} />
                <Route path="/login" element={<ProtectedRoute requireAuth={false}><Login /></ProtectedRoute>} />
                <Route path="/signup" element={<ProtectedRoute requireAuth={false}><SignUp /></ProtectedRoute>} />

                {/* Protected routes - require authentication */}
                <Route path="/dashboard" element={<ProtectedRoute requireAuth={true}><Dashboard /></ProtectedRoute>} />
                <Route path="/analytics" element={<ProtectedRoute requireAuth={true}><Analytics /></ProtectedRoute>} />

                {/* Static pages - accessible to all */}
                <Route path="/terms" element={<ProtectedRoute requireAuth={false}><Terms /></ProtectedRoute>} />
              </Routes>
            </Suspense>
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App

