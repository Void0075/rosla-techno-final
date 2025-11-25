import { useNavigate } from 'react-router-dom'
import { useEffect, memo, useCallback } from 'react'
import { useAuth } from '../hooks/useAuth'

import { motion } from 'framer-motion'
// Move feature data outside component for performance
const upcomingFeatures = [
  {
    icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
    title: 'Interactive Charts',
    description: 'Beautiful visualizations of your energy consumption and emissions data',
    bgColor: 'bg-blue-500'
  },
  {
    icon: 'M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z',
    title: 'Trend Analysis',
    description: 'Track progress over time and identify patterns in your environmental impact',
    bgColor: 'bg-purple-500'
  },
  {
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'Goal Tracking',
    description: 'Monitor your progress toward sustainability targets and milestones',
    bgColor: 'bg-green-500'
  },
  {
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    title: 'Detailed Reports',
    description: 'Export comprehensive reports for stakeholders and compliance',
    bgColor: 'bg-red-500'
  }
]

// Memoized feature card component
const FeatureCard = memo(({ feature }) => (
  <div className="p-6 bg-slate-50 dark:bg-slate-700 rounded-2xl border-2 border-slate-200 dark:border-slate-600">
    <div className="flex items-center gap-4 mb-3">
      <div className={`w-10 h-10 rounded-lg ${feature.bgColor} flex items-center justify-center`}>
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
        </svg>
      </div>
      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
        {feature.title}
      </h3>
    </div>
    <p className="text-slate-600 dark:text-slate-400 text-sm">
      {feature.description}
    </p>
  </div>
))

FeatureCard.displayName = 'FeatureCard'

function Analytics() {
  const navigate = useNavigate()
  const { isAuthenticated, loading } = useAuth()

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated && !loading) {
      navigate('/login')
    }
  }, [isAuthenticated, loading, navigate])

  // Memoize handler
  const handleBackToDashboard = useCallback(() => {
    window.location.href = '/dashboard'
  }, [])

  return (
    <div className="min-h-screen pt-20 bg-white dark:bg-slate-900">
      {/* Header section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white py-12"
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <h1 className="text-4xl font-bold">Analytics</h1>
          <p className="text-green-100 text-lg mt-2">
            Detailed insights and reporting for your energy and emissions data
          </p>
        </div>
      </motion.div>

      {/* Coming soon section */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-24">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border-2 border-slate-200 dark:border-slate-700 p-12 text-center"
        >
          {/* Icon */}
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4, type: "spring", stiffness: 200 }}
            className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-3xl mb-8 shadow-lg"
          >
            <motion.svg
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-12 h-12 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
              />
            </motion.svg>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-5xl font-bold text-slate-900 dark:text-white mb-4"
          >
            Work in Progress
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-2xl text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto leading-relaxed"
          >
            We're building something amazing! Our advanced analytics dashboard with detailed charts, trends, and insights is coming soon.
          </motion.p>

          {/* Feature list */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 max-w-2xl mx-auto"
          >
            {upcomingFeatures.map((feature, index) => (
              <FeatureCard key={index} feature={feature} />
            ))}
          </motion.div>

          {/* Call to action */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="flex flex-col items-center gap-4"
          >
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Stay tuned! This feature is coming very soon.
            </p>
            <motion.button
              onClick={handleBackToDashboard}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold text-lg rounded-xl shadow-lg transition-all duration-300"
            >
              ← Back to Dashboard
            </motion.button>
          </motion.div>

          {/* Decorative dots */}
          <div className="mt-12 flex justify-center gap-2">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 0.9 + i * 0.1 }}
                className="w-2 h-2 bg-green-500 rounded-full"
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Analytics
