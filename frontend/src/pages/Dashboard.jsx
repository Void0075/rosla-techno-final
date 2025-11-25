// ============= DASHBOARD PAGE =============
// Main dashboard for carbon footprint calculator and history

import { useState, useEffect, useMemo, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../hooks/useAuth'
import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

function Dashboard() {
  const navigate = useNavigate()
  const { user, loading, isAuthenticated } = useAuth()
  
  // Tab state (calculator or history)
  const [activeTab, setActiveTab] = useState('calculator')
  const [history, setHistory] = useState([])
  const [loadingHistory, setLoadingHistory] = useState(true)
  
  // Carbon footprint input values
  const [carbonData, setCarbonData] = useState({
    electricity: 0,
    naturalGas: 0,
    transportation: 0,
    waste: 0
  })

  // ============= FETCH CALCULATION HISTORY =============
  // Load user's saved carbon calculations from database
  
  useEffect(() => {
    const fetchHistory = async () => {
      if (!isAuthenticated) return
      
      try {
        const token = localStorage.getItem('token')
        const response = await axios.get(`${API_BASE_URL}/carbon`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        
        // Transform API response to match frontend format
        const formattedHistory = response.data.data.calculations.map(calc => ({
          id: calc._id,
          date: calc.createdAt,
          total: calc.total,
          data: calc.data,
          breakdown: calc.breakdown
        }))
        
        setHistory(formattedHistory)
      } catch (error) {
        console.error('Error fetching history:', error)
      } finally {
        setLoadingHistory(false)
      }
    }

    fetchHistory()
  }, [isAuthenticated])

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated && !loading) {
      navigate('/login')
    }
  }, [isAuthenticated, loading, navigate])

  // ============= CARBON CALCULATIONS =============
  
  // Calculate total carbon emissions (kg CO₂e)
  // Conversion factors: electricity (0.233), natural gas (2.04), transport (0.21), waste (0.5)
  const totalCarbon = useMemo(() => {
    const electricity = parseFloat(carbonData.electricity) * 0.233
    const naturalGas = parseFloat(carbonData.naturalGas) * 2.04
    const transportation = parseFloat(carbonData.transportation) * 0.21
    const waste = parseFloat(carbonData.waste) * 0.5
    return electricity + naturalGas + transportation + waste
  }, [carbonData])

  // Calculate breakdown by category for display
  const carbonBreakdown = useMemo(() => {
    return {
      electricity: parseFloat(carbonData.electricity) * 0.233,
      naturalGas: parseFloat(carbonData.naturalGas) * 2.04,
      transportation: parseFloat(carbonData.transportation) * 0.21,
      waste: parseFloat(carbonData.waste) * 0.5
    }
  }, [carbonData])

  // ============= EVENT HANDLERS =============
  
  // Update carbon data inputs
  const handleCarbonChange = useCallback((e) => {
    const { name, value } = e.target
    setCarbonData(prev => ({
      ...prev,
      [name]: value
    }))
  }, [])

  // Save calculation to database
  const saveCalculation = useCallback(async () => {
    if (totalCarbon === 0) return

    try {
      const token = localStorage.getItem('token')
      const response = await axios.post(
        `${API_BASE_URL}/carbon`,
        {
          total: totalCarbon,
          data: carbonData,
          breakdown: carbonBreakdown
        },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      )

      // Add new calculation to history
      const newEntry = {
        id: response.data.data.calculation._id,
        date: response.data.data.calculation.createdAt,
        total: response.data.data.calculation.total,
        data: response.data.data.calculation.data,
        breakdown: response.data.data.calculation.breakdown
      }

      setHistory([newEntry, ...history])
      
      // Reset form
      setCarbonData({
        electricity: 0,
        naturalGas: 0,
        transportation: 0,
        waste: 0
      })
      
      // Switch to history tab
      setActiveTab('history')
    } catch (error) {
      console.error('Error saving calculation:', error)
      alert('Failed to save calculation. Please try again.')
    }
  }, [carbonData, carbonBreakdown, totalCarbon, history])

  // Delete calculation from database
  const deleteCalculation = useCallback(async (id) => {
    try {
      const token = localStorage.getItem('token')
      await axios.delete(`${API_BASE_URL}/carbon/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      })

      // Remove from local state
      const updatedHistory = history.filter(entry => entry.id !== id)
      setHistory(updatedHistory)
    } catch (error) {
      console.error('Error deleting calculation:', error)
      alert('Failed to delete calculation. Please try again.')
    }
  }, [history])

  // ============= STATISTICS =============
  
  // Calculate number of entries saved this month
  const entriesThisMonth = useMemo(() => {
    const now = new Date()
    const currentMonth = now.getMonth()
    const currentYear = now.getFullYear()
    
    return history.filter(entry => {
      const entryDate = new Date(entry.date)
      return entryDate.getMonth() === currentMonth && entryDate.getFullYear() === currentYear
    }).length
  }, [history])


  if (loading) {
    return (
      <div className="min-h-screen pt-20 bg-linear-to-br from-slate-50 via-green-50/30 to-emerald-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-900 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20 bg-white dark:bg-slate-900">
      {/* Header section */}
      <div className="bg-linear-to-r from-green-600 via-emerald-600 to-teal-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-green-100 text-lg">
              {user?.organization ? `${user.organization}` : 'Welcome to your dashboard'}
            </p>
          </motion.div>

          {/* Stats overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Total Carbon Footprint', value: totalCarbon.toFixed(2), unit: 'kg CO₂e' },
              { label: 'Entries This Month', value: entriesThisMonth.toString(), unit: 'Saved calculations' },
              { label: 'Total Saved', value: history.length.toString(), unit: 'All calculations' }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 * (index + 1) }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20"
              >
                <p className="text-green-100 text-sm mb-2">{stat.label}</p>
                <motion.p 
                  key={stat.value}
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  className="text-4xl font-bold text-white"
                >
                  {stat.value}
                </motion.p>
                <p className="text-green-100 text-xs mt-2">{stat.unit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        {/* Tab buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex gap-4 mb-12"
        >
          {['calculator', 'history'].map((tab) => (
            <motion.button
              key={tab}
              onClick={() => setActiveTab(tab)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-8 py-4 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {tab === 'calculator' ? 'Carbon Calculator' : 'History'}
            </motion.button>
          ))}
        </motion.div>

        {/* Calculator tab */}
        {activeTab === 'calculator' && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-slate-200 dark:border-slate-700"
          >
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
              Carbon Footprint Calculator
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Input fields */}
              <div className="space-y-6">
                <div>
                  <label className="block text-lg font-semibold text-slate-700 dark:text-slate-300 mb-3">
                    Electricity Usage (kWh)
                  </label>
                  <input
                    type="number"
                    name="electricity"
                    value={carbonData.electricity}
                    onChange={handleCarbonChange}
                    className="w-full px-5 py-4 border-2 border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white bg-white dark:bg-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Enter electricity usage"
                    min="0"
                    step="0.1"
                  />
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                    × 0.233 kg CO₂e per kWh
                  </p>
                </div>

                <div>
                  <label className="block text-lg font-semibold text-slate-700 dark:text-slate-300 mb-3">
                    Natural Gas (m³)
                  </label>
                  <input
                    type="number"
                    name="naturalGas"
                    value={carbonData.naturalGas}
                    onChange={handleCarbonChange}
                    className="w-full px-5 py-4 border-2 border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white bg-white dark:bg-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Enter natural gas usage"
                    min="0"
                    step="0.1"
                  />
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                    × 2.04 kg CO₂e per m³
                  </p>
                </div>

                <div>
                  <label className="block text-lg font-semibold text-slate-700 dark:text-slate-300 mb-3">
                    Transportation (km)
                  </label>
                  <input
                    type="number"
                    name="transportation"
                    value={carbonData.transportation}
                    onChange={handleCarbonChange}
                    className="w-full px-5 py-4 border-2 border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white bg-white dark:bg-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Enter transportation distance"
                    min="0"
                    step="0.1"
                  />
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                    × 0.21 kg CO₂e per km
                  </p>
                </div>

                <div>
                  <label className="block text-lg font-semibold text-slate-700 dark:text-slate-300 mb-3">
                    Waste (kg)
                  </label>
                  <input
                    type="number"
                    name="waste"
                    value={carbonData.waste}
                    onChange={handleCarbonChange}
                    className="w-full px-5 py-4 border-2 border-slate-200 dark:border-slate-600 text-slate-900 dark:text-white bg-white dark:bg-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Enter waste weight"
                    min="0"
                    step="0.1"
                  />
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                    × 0.5 kg CO₂e per kg
                  </p>
                </div>
              </div>

              {/* Results display */}
              <div className="bg-linear-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8 border-2 border-green-200 dark:border-green-800/50 flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  Your Carbon Footprint
                </h3>

                <div className="space-y-6">
                  <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">Total emissions</p>
                    <p className="text-5xl font-bold text-green-600">
                      {totalCarbon.toFixed(2)}
                    </p>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mt-2">
                      kg CO₂e
                    </p>
                  </div>

                  <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
                    <p className="text-slate-600 dark:text-slate-400 text-sm mb-3">Emissions breakdown</p>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Electricity</span>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {carbonBreakdown.electricity.toFixed(2)} kg
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Natural Gas</span>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {carbonBreakdown.naturalGas.toFixed(2)} kg
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Transportation</span>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {carbonBreakdown.transportation.toFixed(2)} kg
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Waste</span>
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {carbonBreakdown.waste.toFixed(2)} kg
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800/50">
                    <p className="text-blue-900 dark:text-blue-200 text-sm">
                      <strong>Tip:</strong> Reduce your carbon footprint by using public transportation, conserving energy, and minimizing waste.
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={saveCalculation}
                    disabled={totalCarbon === 0}
                    className="w-full py-4 bg-linear-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-lg transition-all duration-300"
                  >
                    💾 Save Calculation
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* History tab */}
        {activeTab === 'history' && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl p-8 border border-slate-200 dark:border-slate-700"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                Calculation History
              </h2>
              {history.length > 0 && (
                <span className="text-sm text-slate-500 dark:text-slate-400">
                  {history.length} {history.length === 1 ? 'entry' : 'entries'}
                </span>
              )}
            </div>

            {loadingHistory ? (
              <div className="text-center py-12">
                <div className="w-12 h-12 mx-auto mb-4 border-4 border-green-200 border-t-green-600 rounded-full animate-spin"></div>
                <p className="text-slate-500 dark:text-slate-400">Loading history...</p>
              </div>
            ) : history.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-24 h-24 mx-auto mb-6 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center">
                  <svg className="w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <p className="text-slate-600 dark:text-slate-400 text-lg mb-2">
                  No calculations saved yet
                </p>
                <p className="text-slate-500 dark:text-slate-500 text-sm">
                  Use the calculator to track your carbon footprint and save your results here!
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {history.map((entry, index) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-5 border border-slate-200 dark:border-slate-600 hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="bg-green-100 dark:bg-green-900/30 rounded-lg p-3 flex flex-row items-center justify-center min-w-50">
                          <div className="text-center">
                            <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                              {entry.total.toFixed(1)}
                            </p>
                            <p className="text-xs text-green-600 dark:text-green-400 font-medium">kg CO₂e</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                            {new Date(entry.date).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {new Date(entry.date).toLocaleTimeString('en-US', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => deleteCalculation(entry.id)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        title="Delete calculation"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Dashboard

