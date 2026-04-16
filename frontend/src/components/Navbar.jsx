import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { isAuthenticated, logout } from '../services/auth';
import { useLanguage } from '../contexts/LanguageContext';
import { FaBars, FaTimes, FaGlobe, FaSignOutAlt, FaStethoscope, FaDna } from 'react-icons/fa';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [authenticated, setAuthenticated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    setAuthenticated(isAuthenticated());
  }, [location.pathname]);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setAuthenticated(false);
    navigate('/login');
  };

  const navLinks = [
    { path: '/', label: t('home') },
    { path: '/scan', label: t('analysis') },
    { path: '/symptom-checker', label: t('symptomCheckerShort'), icon: <FaStethoscope /> },
    { path: '/tools', label: t('tools') },
    { path: '/about', label: t('about') },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-xl border-b border-gray-100 py-4' : 'bg-transparent py-8'
      }`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 flex items-center justify-center">
              <div className="absolute inset-0 bg-primary/20 rounded-xl blur-md group-hover:bg-primary/40 transition-all duration-300"></div>
              <motion.div
                className="relative bg-gradient-to-tr from-primary to-blue-500 w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-lg"
                whileHover={{ scale: 1.1, rotate: 5 }}
                animate={{ boxShadow: ["0px 0px 0px rgba(59, 130, 246, 0)", "0px 0px 15px rgba(59, 130, 246, 0.5)", "0px 0px 0px rgba(59, 130, 246, 0)"] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <FaDna className="text-xl" />
              </motion.div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight leading-none text-gray-900">
                MediScan
              </span>
              <span className="text-xs font-medium tracking-widest text-primary uppercase">
                AI Health
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`text-base font-bold transition-all px-5 py-2.5 rounded-full flex items-center gap-2 ${isActive(link.path)
                      ? 'bg-primary text-white shadow-lg shadow-blue-500/30'
                      : 'text-gray-700 hover:text-primary hover:bg-blue-50'
                      }`}
                  >
                    {link.icon && <span>{link.icon}</span>}
                    {link.label}
                  </Link>
                </li>
              ))}
              {authenticated && (
                <li>
                  <Link
                    to="/dashboard"
                    className={`text-sm font-semibold transition-all px-4 py-2 rounded-full ${isActive('/dashboard')
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:text-primary'
                      }`}
                  >
                    {t('dashboard')}
                  </Link>
                </li>
              )}
            </ul>

            <div className="h-6 w-px bg-gray-300/30 mx-2"></div>

            <div className="flex items-center gap-4">
              <button
                onClick={toggleLanguage}
                className="p-2 rounded-full transition-all text-gray-600 hover:bg-gray-100"
                title={language === 'ar' ? 'English' : 'العربية'}
              >
                <FaGlobe className="text-xl" />
              </button>

              {authenticated ? (
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-xl text-sm font-bold bg-red-50 text-red-500 hover:bg-red-100 transition-all flex items-center gap-2"
                >
                  <FaSignOutAlt />
                  {t('logout')}
                </button>
              ) : (
                <Link
                  to="/login"
                  className="px-6 py-2 rounded-xl text-sm font-bold bg-white text-primary shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
                >
                  {t('login')}
                </Link>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`lg:hidden text-2xl ${scrolled ? 'text-gray-800' : 'text-white'}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden bg-white border-t overflow-hidden shadow-xl"
          >
            <div className="p-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`p-3 rounded-xl font-semibold flex items-center gap-3 ${isActive(link.path) ? 'bg-primary/10 text-primary' : 'text-gray-600'
                    }`}
                >
                  {link.icon}
                  {link.label}
                </Link>
              ))}
              <hr />
              <button
                onClick={() => { toggleLanguage(); setIsOpen(false); }}
                className="p-3 rounded-xl font-semibold text-gray-600 flex items-center gap-3"
              >
                <FaGlobe /> {language === 'ar' ? 'English' : 'العربية'}
              </button>
              {authenticated ? (
                <button
                  onClick={() => { handleLogout(); setIsOpen(false); }}
                  className="p-3 rounded-xl font-semibold text-red-500 bg-red-50 flex items-center gap-3"
                >
                  <FaSignOutAlt /> {t('logout')}
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="p-3 rounded-xl font-bold bg-primary text-white text-center"
                >
                  {t('login')}
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;

