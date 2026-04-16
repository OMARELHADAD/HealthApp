import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import CountUp from 'react-countup';
import { useLanguage } from '../contexts/LanguageContext';
import { FaMicroscope, FaCheckCircle, FaRobot, FaShieldAlt, FaBolt, FaStethoscope } from 'react-icons/fa';

const Home = () => {
  const { t } = useLanguage();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 50 } }
  };

  return (
    <div className='overflow-x-hidden'>
      {/* Hero Section */}
      <section className="relative py-24 px-5 min-h-[90vh] flex items-center">
        {/* Background Elements */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-500/20 rounded-full blur-[80px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-gray-900"
          >
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-5 py-2 rounded-full mb-6">
              <FaRobot className="text-primary" />
              <span className="font-medium tracking-wide text-sm uppercase text-primary">{t('aiAdvanced')}</span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl lg:text-7xl font-extrabold mb-8 leading-snug tracking-tight text-gray-900"
            >
              {t('heroTitle')}
              {t('heroTitle')}
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600 pb-2">
                <TypeAnimation
                  sequence={[
                    t('heroSubtitle'),
                    2000,
                    'AI Health Analysis',
                    2000,
                    'Chest Scan Expert',
                    2000
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  cursor={true}
                />
              </span>
            </motion.h1>

            <p className="text-xl mb-10 text-gray-600 font-light leading-relaxed max-w-lg">
              {t('heroDescription')}
            </p>

            <div className="flex flex-wrap gap-5 mb-16">
              <Link to="/scan">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-primary text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-blue-500/20 flex items-center gap-3"
                >
                  <FaMicroscope />
                  {t('startAnalysis')}
                </motion.button>
              </Link>
              <Link to="/symptom-checker">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white border border-gray-200 text-gray-700 px-8 py-4 rounded-2xl font-bold flex items-center gap-3 hover:bg-gray-50 hover:border-gray-300 shadow-sm"
                >
                  <FaStethoscope />
                  {t('symptomCheckerTitle') || "Check Symptoms"}
                </motion.button>
              </Link>
            </div>

            <div className="flex gap-12 border-t border-gray-200 pt-8">
              <div>
                <div className="text-4xl font-bold mb-1 text-gray-900 flex text-left ltr:flex-row rtl:flex-row-reverse">
                  <CountUp end={1000000} duration={3} prefix="+" separator="," />
                </div>
                <div className="text-sm text-gray-500 uppercase tracking-widest">{t('casesTrained')}</div>
              </div>
              <div>
                <div className="text-4xl font-bold mb-1 text-gray-900 flex">
                  <CountUp end={96.51} duration={3} decimals={2} suffix="%" />
                </div>
                <div className="text-sm text-gray-500 uppercase tracking-widest">{t('systemAccuracy')}</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[500px] hidden lg:block"
          >
            {/* Floating Cards */}
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute top-10 right-10 bg-white/95 backdrop-blur-sm p-5 rounded-2xl shadow-2xl flex items-center gap-4 z-20 max-w-xs"
            >
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600 text-xl">
                <FaCheckCircle />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Advanced Detection</h3>
                <p className="text-xs text-gray-500">Processed in seconds</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ x: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-20 -right-6 bg-white/95 backdrop-blur-sm p-4 rounded-2xl shadow-xl flex items-center gap-4 z-20 max-w-xs"
            >
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center text-yellow-600 text-lg">
                <FaBolt />
              </div>
              <div>
                <h3 className="font-bold text-gray-800 text-sm">{t('instantResults')}</h3>
                <p className="text-[10px] text-gray-500 whitespace-nowrap">{t('analysisSpeed')}</p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-20 left-10 bg-white/95 backdrop-blur-sm p-5 rounded-2xl shadow-2xl flex items-center gap-4 z-30 max-w-xs"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-primary text-xl">
                <FaShieldAlt />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Secure & Private</h3>
                <p className="text-xs text-gray-500">Encrypted data processing</p>
              </div>
            </motion.div>

            {/* Abstract Visual */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-400/20 to-purple-400/20 rounded-full blur-3xl border border-white/10 animate-pulse"></div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-white py-32 px-5 rounded-t-[3rem] relative z-20 -mt-10 shadow-[0_-20px_60px_rgba(0,0,0,0.1)]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{t('whyCoviScan')}</h2>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">Combining state-of-the-art AI with medical expertise.</p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {[
              { icon: <FaRobot />, title: t('aiAdvanced'), desc: t('aiDescription'), color: 'bg-blue-100 text-blue-600' },
              { icon: <FaBolt />, title: t('instantResults'), desc: t('instantDescription'), color: 'bg-yellow-100 text-yellow-600' },
              { icon: <FaShieldAlt />, title: t('secureFree'), desc: t('secureDescription'), color: 'bg-green-100 text-green-600' },
              { icon: <FaCheckCircle />, title: t('highAccuracy'), desc: t('accuracyDescription'), color: 'bg-purple-100 text-purple-600' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-gray-50 p-8 rounded-3xl border border-gray-100 hover:shadow-xl transition-all duration-300 group"
              >
                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center text-3xl mb-6 shadow-sm group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-gray-800">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

