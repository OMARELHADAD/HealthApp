import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const About = () => {
  const { t } = useLanguage();
  const aboutCardsRef = useRef([]);

  useEffect(() => {
    // Animation on scroll
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    aboutCardsRef.current.forEach(el => {
      if (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s, transform 0.6s';
        observer.observe(el);
      }
    });

    return () => {
      aboutCardsRef.current.forEach(el => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  return (
    <section className="pt-32 pb-10 px-5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center text-gray-800 mb-10"
        >
          <h1 className="text-5xl font-bold mb-3">
            <i className="fas fa-info-circle"></i> {t('aboutTitle')}
          </h1>
          <p className="text-xl">{t('aboutSubtitle')}</p>
        </motion.div>

        <div className="space-y-8">
          <div
            ref={el => aboutCardsRef.current[0] = el}
            className="bg-white rounded-3xl p-10 shadow-2xl"
          >
            <div className="text-6xl mb-5">🎯</div>
            <h2 className="text-3xl font-bold text-primary mb-5">{t('ourVision')}</h2>
            <p className="text-lg text-gray-700 leading-relaxed whitespace-pre-line">
              {t('visionText')}
            </p>
          </div>

          <div
            ref={el => aboutCardsRef.current[1] = el}
            className="bg-white rounded-3xl p-10 shadow-2xl"
          >
            <div className="text-6xl mb-5">🤖</div>
            <h2 className="text-3xl font-bold text-primary mb-5">{t('technology')}</h2>
            <ul className="space-y-3">
              <li className="bg-light p-4 rounded-xl">
                <strong>{t('algorithm')}:</strong> Random Forest Classifier
              </li>
              <li className="bg-light p-4 rounded-xl">
                <strong>{t('trainingData')}:</strong> 1,048,575 {t('trainingCases')}
              </li>
              <li className="bg-light p-4 rounded-xl">
                <strong>{t('accuracy')}:</strong> 96.51%
              </li>
              <li className="bg-light p-4 rounded-xl">
                <strong>{t('variables')}:</strong> 13 {t('medicalVariable')}
              </li>
              <li className="bg-light p-4 rounded-xl">
                <strong>{t('backend')}:</strong> FastAPI + Python
              </li>
              <li className="bg-light p-4 rounded-xl">
                <strong>{t('frontend')}:</strong> React + Tailwind CSS
              </li>
            </ul>
          </div>

          <div
            ref={el => aboutCardsRef.current[2] = el}
            className="bg-white rounded-3xl p-10 shadow-2xl"
          >
            <div className="text-6xl mb-5">⚠️</div>
            <h2 className="text-3xl font-bold text-primary mb-5">{t('importantNotice')}</h2>
            <div className="bg-yellow-50 border-r-4 border-warning p-6 rounded-xl">
              <p className="text-yellow-900 font-semibold text-lg leading-relaxed whitespace-pre-line">
                {t('noticeText')}
              </p>
            </div>
          </div>

          <div
            ref={el => aboutCardsRef.current[3] = el}
            className="bg-white rounded-3xl p-10 shadow-2xl"
          >
            <div className="text-6xl mb-5">📊</div>
            <h2 className="text-3xl font-bold text-primary mb-5">{t('variablesUsed')}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                '👤 الجنس',
                '🎂 العمر',
                '🏥 نوع المريض',
                '🫁 التهاب رئوي',
                '🍬 السكري',
                '💨 انسداد رئوي',
                '😮‍💨 الربو',
                '🛡️ ضعف المناعة',
                '💓 ضغط الدم',
                '❤️ أمراض القلب',
                '⚖️ السمنة',
                '🫘 الفشل الكلوي',
                '🚬 التدخين',
              ].map((variable, index) => (
                <div key={index} className="bg-light p-4 rounded-xl text-center">
                  {variable}
                </div>
              ))}
            </div>
          </div>

          <div
            ref={el => aboutCardsRef.current[4] = el}
            className="bg-white rounded-3xl p-10 shadow-2xl"
          >
            <div className="text-6xl mb-5">🔒</div>
            <h2 className="text-3xl font-bold text-primary mb-5">{t('privacy')}</h2>
            <ul className="space-y-3">
              {t('privacyText').split('\n').map((item, index) => (
                <li key={index} className="p-3">{item}</li>
              ))}
            </ul>
          </div>

          <div
            ref={el => aboutCardsRef.current[5] = el}
            className="bg-white rounded-3xl p-10 shadow-2xl"
          >
            <div className="text-6xl mb-5">📈</div>
            <h2 className="text-3xl font-bold text-primary mb-5">{t('statistics')}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
              <div className="bg-light p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-primary mb-2">1,048,575</div>
                <div className="text-gray-600">{t('trainingCases')}</div>
              </div>
              <div className="bg-light p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-primary mb-2">96.51%</div>
                <div className="text-gray-600">{t('modelAccuracy')}</div>
              </div>
              <div className="bg-light p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-primary mb-2">13</div>
                <div className="text-gray-600">{t('medicalVariable')}</div>
              </div>
              <div className="bg-light p-6 rounded-xl text-center">
                <div className="text-3xl font-bold text-primary mb-2">&lt;1s</div>
                <div className="text-gray-600">{t('analysisSpeed')}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary to-secondary rounded-3xl p-16 text-center text-white mt-10">
          <h2 className="text-4xl font-bold mb-8">{t('readyToTry')}</h2>
          <Link
            to="/scan"
            className="inline-flex items-center gap-3 bg-white text-primary px-10 py-5 rounded-xl text-xl font-semibold hover:transform hover:-translate-y-1 hover:shadow-2xl transition-all"
          >
            <i className="fas fa-microscope"></i>
            {t('startAnalysis')}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default About;

