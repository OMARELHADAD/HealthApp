import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { FaGithub, FaTwitter, FaLinkedin, FaStethoscope, FaDna } from 'react-icons/fa';

const Footer = ({ showFull = false }) => {
  const { t } = useLanguage();

  if (!showFull) {
    return (
      <footer className="bg-white border-t border-gray-100 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-5 text-center">
          <p className="text-gray-500">© 2025 MediScan AI. {t('allRightsReserved')}</p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-gray-900 text-white pt-20 pb-10 mt-20 rounded-t-[3rem]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-tr from-primary to-blue-500 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
                <FaDna className="text-xl" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold leading-none">MediScan</span>
                <span className="text-xs font-medium tracking-widest text-blue-400 uppercase">AI Health</span>
              </div>
            </Link>
            <p className="text-gray-400 leading-relaxed mb-6">
              {t('heroDescription')?.substring(0, 100)}...
            </p>
            <div className="flex gap-4">
              {[FaTwitter, FaGithub, FaLinkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all">
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">{t('quickLinks') || "Quick Links"}</h4>
            <ul className="space-y-4">
              {[
                { path: '/', label: t('home') },
                { path: '/scan', label: t('analysis') },
                { path: '/symptom-checker', label: t('symptomCheckerTitle') || 'Symptom Checker' },
                { path: '/about', label: t('about') },
              ].map((link) => (
                <li key={link.path}>
                  <Link to={link.path} className="text-gray-400 hover:text-white hover:translate-x-2 transition-all inline-block">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">{t('legal') || "Legal"}</h4>
            <ul className="space-y-4">
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">{t('privacyPolicy') || "Privacy Policy"}</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">{t('termsOfService') || "Terms of Service"}</Link></li>
              <li><Link to="#" className="text-gray-400 hover:text-white transition-colors">{t('disclaimer')}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">{t('systemAccuracy')}</h4>
            <div className="bg-gradient-to-br from-primary to-blue-600 p-6 rounded-2xl shadow-xl">
              <div className="text-4xl font-black mb-1">96.51%</div>
              <div className="text-blue-100 text-sm opacity-90 mb-4">{t('accuracyDescription')}</div>
              <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full bg-white w-[96.51%]"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
          <p className="text-gray-500">
            © {new Date().getFullYear()} MediScan AI. {t('allRightsReserved')}
          </p>
          <p className="text-xs text-gray-600 max-w-md">
            ⚠️ {t('disclaimerText') || "This tool is for educational and screening purposes only. Always consult a healthcare professional for medical advice."}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

