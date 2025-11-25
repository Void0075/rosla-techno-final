import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

function Terms() {
  return (
    <div className="min-h-screen pt-16 bg-white dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-6 sm:px-8 lg:px-12 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-4">
              Terms of Service
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-400">
              Last updated: November 20, 2024
            </p>
          </motion.div>

          {/* Content */}
          <div className="prose prose-slate dark:prose-invert max-w-none">
            {[
              {
                title: '1. Acceptance of Terms',
                content: 'By accessing and using Rosla Technology\'s energy management and emissions tracking platform, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.'
              },
              {
                title: '2. Description of Service',
                content: 'Rosla Technology provides a comprehensive platform for monitoring energy consumption, tracking greenhouse gas emissions, and managing sustainability goals. Our services include real-time data analytics, reporting tools, and compliance management features.'
              },
              {
                title: '3. User Accounts',
                content: 'To access our services, you must create an account. You are responsible for:',
                list: [
                  'Maintaining the confidentiality of your account credentials',
                  'All activities that occur under your account',
                  'Providing accurate and complete information',
                  'Notifying us immediately of any unauthorized use'
                ]
              },
              {
                title: '4. Data Privacy and Security',
                content: 'We take your privacy seriously. All data collected through our platform is handled in accordance with our Privacy Policy. We implement industry-standard security measures to protect your information.'
              },
              {
                title: '5. Acceptable Use',
                content: 'You agree not to:',
                list: [
                  'Use the service for any illegal purposes',
                  'Attempt to gain unauthorized access to our systems',
                  'Interfere with or disrupt the service',
                  'Upload or transmit malicious code',
                  'Violate any applicable laws or regulations'
                ]
              },
              {
                title: '6. Subscription and Payment',
                content: 'We offer both free and paid subscription plans. Paid subscriptions are billed in advance on a recurring basis. You may cancel your subscription at any time, with cancellation taking effect at the end of the current billing period.'
              },
              {
                title: '7. Limitation of Liability',
                content: 'Rosla Technology provides the service "as is" without warranties of any kind. We are not liable for any indirect, incidental, special, or consequential damages arising from your use of the service.'
              },
              {
                title: '8. Changes to Terms',
                content: 'We reserve the right to modify these terms at any time. We will notify users of any material changes via email or through the platform. Continued use of the service after changes constitutes acceptance of the new terms.'
              }
            ].map((section, index) => (
              <motion.section 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="mb-10"
              >
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                  {section.title}
                </h2>
                <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {section.content}
                </p>
                {section.list && (
                  <ul className="list-disc list-inside text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-4 ml-4">
                    {section.list.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
              </motion.section>
            ))}

            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="mb-10"
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                9. Contact Information
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <div className="bg-slate-50 dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                <p className="text-base text-slate-700 dark:text-slate-300">
                  <strong>Email:</strong> support@roslatechno.com
                </p>
                <p className="text-base text-slate-700 dark:text-slate-300 mt-2">
                  <strong>Address:</strong> Rosla Technology Headquarters
                </p>
              </div>
            </motion.section>
          </div>

          {/* Back to Home */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-700"
          >
            <Link to="/">
              <motion.button
                whileHover={{ scale: 1.05, x: -5 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 text-green-600 dark:text-green-400 font-semibold hover:text-green-700 dark:hover:text-green-300 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Home
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}

export default Terms

