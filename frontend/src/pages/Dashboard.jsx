import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getCurrentUser, logout } from '../services/auth';
import { getDashboardStats, getUserPredictions } from '../services/dashboard';
import { useLanguage } from '../contexts/LanguageContext';
import {
  FaChartLine, FaMicroscope, FaSignOutAlt, FaChartBar, FaCalendarAlt,
  FaExclamationTriangle, FaPercentage, FaChartPie, FaClock, FaHistory,
  FaArrowRight, FaArrowLeft, FaInbox, FaUser
} from 'react-icons/fa';

const Dashboard = () => {
  const { t, language } = useLanguage();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userData, statsData, predictionsData] = await Promise.all([
          getCurrentUser(),
          getDashboardStats(),
          getUserPredictions(5)
        ]);
        setUser(userData);
        setStats(statsData);
        setPredictions(predictionsData);
      } catch (err) {
        setError(err.message);
        if (err.message.includes('token') || err.message.includes('401')) {
          logout();
          navigate('/login');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(() => {
      // Refresh logic - simplified for now
    }, 30000);
    return () => clearInterval(interval);
  }, [navigate]);

  // Safe Stats Wrapper
  const safeStats = stats ? {
    total_predictions: stats.total_scans || 0,
    recent_predictions: stats.total_scans || 0, // Fallback as we don't have monthly specific in simple backend
    positive_count: stats.covid_positive || 0,
    average_probability: 0, // Not provided by backend
    risk_distribution: {
      high: stats.covid_positive || 0,
      medium: 0,
      low: stats.normal_scans || 0
    },
    latest_prediction: predictions.length > 0 ? predictions[predictions.length - 1] : null
  } : null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error && !user) return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md w-full">
        <FaExclamationTriangle className="text-5xl text-red-500 mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">{t('anErrorOccurred')}</h2>
        <p className="text-gray-600 mb-6">{error}</p>
        <button onClick={() => window.location.reload()} className="w-full bg-primary text-white py-3 rounded-xl font-bold mb-3">{t('retry')}</button>
        <button onClick={() => navigate('/login')} className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-bold">{t('backToLogin')}</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50/50 py-10 px-5 pt-24">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row justify-between items-center gap-6"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3 mb-2">
              <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xl">
                <FaChartLine />
              </span>
              {t('controlPanel')}
            </h1>
            {user && (
              <p className="text-gray-500 ml-1">
                {t('welcome')}, <span className="font-bold text-gray-800">{user.name}</span>
              </p>
            )}
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <Link to="/scan" className="flex-1 md:flex-none bg-primary text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-blue-500/20 hover:scale-105 transition flex items-center justify-center gap-2">
              <FaMicroscope /> {t('newAnalysis')}
            </Link>
            <button onClick={handleLogout} className="px-6 py-3 rounded-xl font-bold text-red-500 bg-red-50 hover:bg-red-100 transition flex items-center justify-center gap-2">
              <FaSignOutAlt />
            </button>
          </div>
        </motion.div>

        {safeStats && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: t('totalAnalyses'), value: safeStats.total_predictions, icon: <FaChartBar />, color: 'text-blue-600 bg-blue-50' },
                { title: t('monthlyAnalyses'), value: safeStats.recent_predictions, icon: <FaCalendarAlt />, color: 'text-green-600 bg-green-50' },
                { title: t('positive'), value: safeStats.positive_count, icon: <FaExclamationTriangle />, color: 'text-red-600 bg-red-50' },
                { title: t('averageProbability'), value: `${safeStats.average_probability}%`, icon: <FaPercentage />, color: 'text-purple-600 bg-purple-50' }
              ].map((item, idx) => (
                <motion.div key={idx} variants={itemVariants} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center text-xl`}>
                      {item.icon}
                    </div>
                  </div>
                  <h3 className="text-gray-500 text-sm font-medium">{item.title}</h3>
                  <p className="text-3xl font-bold text-gray-800 mt-1">{item.value}</p>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Risk Distribution */}
              <motion.div variants={itemVariants} className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <FaChartPie className="text-gray-400" /> {t('riskDistribution')}
                </h2>
                <div className="space-y-6">
                  {[
                    { label: t('high'), value: safeStats.risk_distribution.high, color: 'bg-red-500', text: 'text-red-500' },
                    { label: t('medium'), value: safeStats.risk_distribution.medium, color: 'bg-yellow-500', text: 'text-yellow-500' },
                    { label: t('low'), value: safeStats.risk_distribution.low, color: 'bg-green-500', text: 'text-green-500' }
                  ].map((risk, idx) => {
                    const total = safeStats.risk_distribution.high + safeStats.risk_distribution.medium + safeStats.risk_distribution.low;
                    const pct = total > 0 ? (risk.value / total) * 100 : 0;
                    return (
                      <div key={idx}>
                        <div className="flex justify-between mb-2 text-sm font-semibold">
                          <span className={risk.text}>{risk.label}</span>
                          <span className="text-gray-400">{pct.toFixed(1)}%</span>
                        </div>
                        <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${pct}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className={`h-full ${risk.color}`}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </motion.div>

              {/* Latest Prediction */}
              {safeStats.latest_prediction && (
                <motion.div variants={itemVariants} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex flex-col">
                  <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <FaClock className="text-gray-400" /> {t('latestAnalysis')}
                  </h2>

                  <div className={`flex-1 rounded-2xl p-6 border-2 flex flex-col items-center justify-center text-center
                     ${safeStats.latest_prediction.prediction === 'Positive' ? 'border-red-100 bg-red-50/50' : 'border-green-100 bg-green-50/50'}`}>
                    <div className="text-4xl mb-4">
                      {safeStats.latest_prediction.prediction === 'Positive' ? '⚠️' : '✅'}
                    </div>
                    <h3 className={`text-2xl font-bold mb-2 ${safeStats.latest_prediction.prediction === 'Positive' ? 'text-red-600' : 'text-green-600'}`}>
                      {safeStats.latest_prediction.prediction === 'Positive' ? t('positive') : t('negative')}
                    </h3>
                    <div className="text-4xl font-black text-gray-800 mb-4">
                      {(safeStats.latest_prediction.probability * 100).toFixed(1)}%
                    </div>
                    <Link to="/scan" className="w-full py-3 rounded-xl bg-white border border-gray-200 font-bold hover:bg-gray-50 transition text-sm">
                      {t('newAnalysis')}
                    </Link>
                  </div>
                </motion.div>
              )}
            </div>

            {/* History */}
            <motion.div variants={itemVariants} className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FaHistory className="text-gray-400" /> {t('analysisHistory')}
                </h2>
                <Link to="/scan" className="text-primary font-bold text-sm hover:underline">{t('viewAll')}</Link>
              </div>

              {predictions.length > 0 ? (
                <div className="grid gap-4">
                  {predictions.map(pred => (
                    <div key={pred.id} className="flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-primary/30 hover:bg-blue-50/30 transition">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl
                           ${pred.prediction === 'Positive' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                          {pred.prediction === 'Positive' ? <FaExclamationTriangle /> : <FaCheckCircleWrapper prediction={pred.prediction} />}
                        </div>
                        <div>
                          <div className="font-bold text-gray-800">
                            {pred.prediction === 'Positive' ? t('positive') : t('negative')}
                          </div>
                          <div className="text-xs text-gray-500">
                            {new Date(pred.created_at).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-lg">{(pred.probability * 100).toFixed(1)}%</div>
                        <div className={`text-xs font-bold px-2 py-0.5 rounded-full inline-block
                           ${pred.risk_level === 'High' ? 'bg-red-100 text-red-600' :
                            pred.risk_level === 'Medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-green-100 text-green-600'}`}>
                          {pred.risk_level}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 text-gray-400">
                  <FaInbox className="text-4xl mx-auto mb-3 opacity-30" />
                  <p>{t('noAnalyses')}</p>
                </div>
              )}
            </motion.div>

          </motion.div>
        )}
      </div>
    </div>
  );
};

// Helper component for icon
const FaCheckCircleWrapper = () => (
  // We can't import dynamic icon names easily in icons library without fuller import
  // so we just return a simple check icon path or use the component if imported
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg">
    <path d="M504 256c0 136.967-111.033 248-248 248S8 392.967 8 256 119.033 8 256 8s248 111.033 248 248zM227.314 387.314l184-184c6.248-6.248 6.248-16.379 0-22.627l-22.627-22.627c-6.248-6.249-16.379-6.249-22.628 0L216 308.118l-70.059-70.059c-6.248-6.248-16.379-6.248-22.628 0l-22.627 22.627c-6.248 6.248-6.248 16.379 0 22.627l104 104c6.249 6.249 16.379 6.249 22.628 0z"></path>
  </svg>
);

export default Dashboard;
