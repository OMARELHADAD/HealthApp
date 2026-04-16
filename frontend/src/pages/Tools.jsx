import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const Tools = () => {
  const { t, language } = useLanguage();
  const toolCardsRef = useRef([]);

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

    toolCardsRef.current.forEach(el => {
      if (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s, transform 0.6s';
        observer.observe(el);
      }
    });

    return () => {
      toolCardsRef.current.forEach(el => {
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const handleToolClick = () => {
    alert(t('comingSoon'));
  };

  const tools = [
    { icon: '📊', title: t('tool_risk_title'), desc: t('tool_risk_desc'), btn: t('tool_risk_btn') },
    { icon: '📝', title: t('tool_symptoms_title'), desc: t('tool_symptoms_desc'), btn: t('tool_symptoms_btn') },
    { icon: '📅', title: t('tool_schedule_title'), desc: t('tool_schedule_desc'), btn: t('tool_schedule_btn') },
    { icon: '💊', title: t('tool_meds_title'), desc: t('tool_meds_desc'), btn: t('tool_meds_btn') },
    { icon: '🏥', title: t('tool_centers_title'), desc: t('tool_centers_desc'), btn: t('tool_centers_btn') },
    { icon: '📱', title: t('tool_app_title'), desc: t('tool_app_desc'), btn: t('tool_app_btn') },
    { icon: '🔔', title: t('tool_alerts_title'), desc: t('tool_alerts_desc'), btn: t('tool_alerts_btn') },
    { icon: '📈', title: t('tool_stats_title'), desc: t('tool_stats_desc'), btn: t('tool_stats_btn') },
    { icon: '💬', title: t('tool_consult_title'), desc: t('tool_consult_desc'), btn: t('tool_consult_btn') },
    { icon: '📚', title: t('tool_library_title'), desc: t('tool_library_desc'), btn: t('tool_library_btn') },
    { icon: '🎓', title: t('tool_courses_title'), desc: t('tool_courses_desc'), btn: t('tool_courses_btn') },
    { icon: '🤝', title: t('tool_community_title'), desc: t('tool_community_desc'), btn: t('tool_community_btn') },
  ];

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
            <i className="fas fa-toolbox"></i> {t('toolsTitle')}
          </h1>
          <p className="text-xl">{t('toolsSubtitle')}</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
          {tools.map((tool, index) => (
            <div
              key={index}
              ref={el => toolCardsRef.current[index] = el}
              className="bg-white rounded-3xl p-10 text-center shadow-2xl hover:transform hover:-translate-y-2 hover:shadow-3xl transition-all"
            >
              <div className="text-6xl mb-5">{tool.icon}</div>
              <h3 className="text-xl font-bold text-primary mb-4">{tool.title}</h3>
              <p className="text-gray-600 mb-6">{tool.desc}</p>
              <button
                onClick={handleToolClick}
                className="bg-secondary text-white px-6 py-3 rounded-xl font-semibold flex items-center justify-center gap-2 hover:transform hover:-translate-y-1 hover:shadow-xl transition-all w-full"
              >
                {language === 'ar' ? <i className="fas fa-arrow-left"></i> : null}
                {tool.btn}
                {language !== 'ar' ? <i className="fas fa-arrow-right"></i> : null}
              </button>
            </div>
          ))}
        </div>

        <div className="bg-yellow-50 border-r-4 border-warning p-8 rounded-xl">
          <h3 className="text-xl font-bold text-yellow-900 mb-3 flex items-center gap-2">
            <i className="fas fa-info-circle"></i>
            {t('note')}
          </h3>
          <p className="text-yellow-900">
            {t('toolsNote')}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Tools;

