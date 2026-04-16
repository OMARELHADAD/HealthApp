import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { predictDisease, assessCovidRisk } from '../services/symptomApi';
import { fullSymptomList } from '../utils/symptomsData';
import { diseaseTranslations } from '../utils/diseaseTranslations';
import {
    FaStethoscope, FaUser, FaClipboardList, FaArrowRight, FaArrowLeft, FaCheck, FaSearch, FaThermometerHalf, FaRedo
} from 'react-icons/fa';

const SymptomChecker = () => {
    const { t, language } = useLanguage();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [direction, setDirection] = useState(1);

    // Data State
    const [formData, setFormData] = useState({
        age: '',
        gender: 'male',
        highTemp: false,
        tempC: '', // optional
        highBP: false,
        sysBP: '',
        diaBP: '',
        travel: false,
        contact: false,
    });

    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedSymptoms, setSelectedSymptoms] = useState([]);
    const [results, setResults] = useState(null);

    // --- Step 3 Component: Symptoms Selection (Expanded) ---
    // Extract unique categories
    const categories = ['All', ...new Set(fullSymptomList.map(s => s.category).filter(Boolean))];

    const filteredSymptoms = fullSymptomList.filter(s => {
        const matchesSearch = (language === 'ar' ? (s.labelAr || s.label) : s.label).toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const handleNext = () => {
        setDirection(1);
        setStep(prev => prev + 1);
    };

    const handleBack = () => {
        if (step > 1) {
            setDirection(-1);
            setStep(prev => prev - 1);
        }
    };

    const toggleSymptom = (value) => {
        if (selectedSymptoms.includes(value)) {
            setSelectedSymptoms(selectedSymptoms.filter(s => s !== value));
        } else {
            setSelectedSymptoms([...selectedSymptoms, value]);
        }
    };

    const submitAssessment = async () => {
        setLoading(true);
        try {
            // 1. General Disease Prediction
            const diseaseRes = await predictDisease(selectedSymptoms);

            // 2. Covid Risk Assessment
            const covidPayload = {
                age: parseInt(formData.age) || 30,
                gender: formData.gender,
                has_high_temp: formData.highTemp,
                temperature_c: formData.tempC ? parseFloat(formData.tempC) : null,
                has_high_bp: formData.highBP,
                systolic_bp: formData.sysBP ? parseFloat(formData.sysBP) : null,
                diastolic_bp: formData.diaBP ? parseFloat(formData.diaBP) : null,
                symptoms: selectedSymptoms.reduce((acc, curr) => ({ ...acc, [curr]: true }), {}),
                symptom_onset_days: 0,
                recent_travel: formData.travel,
                contact_confirmed: formData.contact
            };

            const covidRes = await assessCovidRisk(covidPayload);

            setResults({
                disease: diseaseRes.success ? diseaseRes.predicted_disease : (diseaseRes.error || 'Unknown Error'),
                covid: covidRes.success ? covidRes.current : null
            });
            handleNext();
        } catch (e) {
            console.error(e);
            // fallback
            handleNext();
        } finally {
            setLoading(false);
        }
    };

    // Animation Variants
    const variants = {
        enter: (direction) => ({
            x: direction > 0 ? 50 : -50,
            opacity: 0
        }),
        center: {
            x: 0,
            opacity: 1
        },
        exit: (direction) => ({
            x: direction < 0 ? 50 : -50,
            opacity: 0
        })
    };

    return (
        <div className="container mx-auto px-4 py-8 min-h-[85vh] flex items-center justify-center pt-32">
            <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden min-h-[600px] flex flex-col relative transition-colors duration-300">

                {/* Header */}
                <div className="bg-primary/10 p-6 flex justify-between items-center relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <h1 className="text-3xl font-bold text-primary flex items-center gap-3">
                            <FaStethoscope className="text-4xl" />
                            {t('symptomCheckerTitle')}
                        </h1>
                        <p className="text-gray-600 dark:text-gray-300 mt-2">{t('symptomCheckerSubtitle')}</p>
                    </motion.div>
                    <div className="hidden md:block">
                        <div className="flex gap-2 text-sm font-semibold">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className={`w-8 h-8 rounded-full flex items-center justify-center border-2 
                  ${step >= i ? 'bg-primary text-white border-primary' : 'bg-transparent text-gray-400 border-gray-200'}`}>
                                    {i}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 p-8 relative overflow-hidden">
                    <AnimatePresence custom={direction} mode='wait'>

                        {/* Step 1: Intro */}
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.3 }}
                                className="h-full flex flex-col items-center justify-center text-center space-y-8"
                            >
                                <motion.div
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 0.2, type: 'spring' }}
                                    className="w-48 h-48 bg-blue-50 rounded-full flex items-center justify-center mb-4"
                                >
                                    <FaUser className="text-8xl text-primary" />
                                </motion.div>
                                <h2 className="text-2xl font-bold">{t('scIntroTitle')}</h2>
                                <p className="text-gray-600 max-w-lg">{t('scIntroDesc')}</p>
                                <button
                                    onClick={handleNext}
                                    className="px-8 py-4 bg-primary text-white rounded-full text-xl font-bold shadow-lg hover:shadow-xl hover:bg-secondary transform transition hover:-translate-y-1 flex items-center gap-2"
                                >
                                    {t('scStartBtn')} <FaArrowRight />
                                </button>
                            </motion.div>
                        )}

                        {/* Step 2: Vitals */}
                        {step === 2 && (
                            <motion.div
                                key="step2"
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.3 }}
                                className="h-full flex flex-col"
                            >
                                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                    <span className="w-10 h-10 rounded-full bg-blue-100 text-primary flex items-center justify-center text-lg">1</span>
                                    {t('step2Patient')}
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Age */}
                                    <div className="space-y-2">
                                        <label className="font-semibold block">{t('scAge')}</label>
                                        <input
                                            type="number"
                                            value={formData.age}
                                            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                            className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-primary outline-none"
                                            placeholder="e.g. 30"
                                        />
                                    </div>
                                    {/* Gender */}
                                    <div className="space-y-2">
                                        <label className="font-semibold block">{t('scGender')}</label>
                                        <div className="flex gap-4">
                                            {['male', 'female'].map(g => (
                                                <button
                                                    key={g}
                                                    onClick={() => setFormData({ ...formData, gender: g })}
                                                    className={`flex-1 p-3 rounded-xl border-2 font-semibold capitalize transition-all
                            ${formData.gender === g ? 'border-primary bg-primary/10 text-primary' : 'border-gray-200 text-gray-500 hover:border-gray-300'}`}
                                                >
                                                    {g === 'male' ? t('male') : t('female')}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* High Temp */}
                                    <div className="space-y-4 md:col-span-2 bg-gray-50 p-6 rounded-2xl">
                                        <div className="flex items-center justify-between">
                                            <label className="font-semibold flex items-center gap-2">
                                                <FaThermometerHalf className="text-red-500" /> {t('scHighTemp')}
                                            </label>
                                            <input
                                                type="checkbox"
                                                checked={formData.highTemp}
                                                onChange={(e) => setFormData({ ...formData, highTemp: e.target.checked })}
                                                className="w-6 h-6 text-primary rounded focus:ring-primary"
                                            />
                                        </div>
                                        {formData.highTemp && (
                                            <motion.input
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                type="number"
                                                placeholder={t('scTempC')}
                                                value={formData.tempC}
                                                onChange={(e) => setFormData({ ...formData, tempC: e.target.value })}
                                                className="w-full p-3 border rounded-xl"
                                            />
                                        )}
                                    </div>

                                    {/* Travel & Contact */}
                                    <div className="space-y-4 md:col-span-2">
                                        <label className="flex items-center gap-3 p-4 border rounded-xl cursor-pointer hover:bg-gray-50 transition">
                                            <input
                                                type="checkbox"
                                                checked={formData.travel}
                                                onChange={(e) => setFormData({ ...formData, travel: e.target.checked })}
                                                className="w-5 h-5"
                                            />
                                            <span>{t('scTravel')}</span>
                                        </label>
                                        <label className="flex items-center gap-3 p-4 border rounded-xl cursor-pointer hover:bg-gray-50 transition">
                                            <input
                                                type="checkbox"
                                                checked={formData.contact}
                                                onChange={(e) => setFormData({ ...formData, contact: e.target.checked })}
                                                className="w-5 h-5"
                                            />
                                            <span>{t('scContact')}</span>
                                        </label>
                                    </div>
                                </div>

                                <div className="mt-auto pt-8 flex justify-between">
                                    <button onClick={handleBack} className="px-6 py-3 text-gray-500 hover:text-gray-800 font-semibold">{t('scBack')}</button>
                                    <button onClick={handleNext} className="px-8 py-3 bg-primary text-white rounded-xl font-bold shadow-md hover:scale-105 transition">
                                        {t('scNext')}
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 3: Symptoms */}
                        {step === 3 && (
                            <motion.div
                                key="step3"
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.3 }}
                                className="h-full flex flex-col"
                            >
                                <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                                    <span className="w-10 h-10 rounded-full bg-blue-100 text-primary flex items-center justify-center text-lg">2</span>
                                    {t('step3Symptoms')}
                                </h2>
                                <p className="mb-4 text-gray-500">{t('scSelectSymptoms')}</p>

                                {/* Categories & Search */}
                                <div className="space-y-4 mb-4">
                                    {/* Search Bar */}
                                    <div className="relative">
                                        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder={t('scSearchSymptoms')}
                                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                    </div>

                                    {/* Categories Tabs */}
                                    <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar no-scrollbar">
                                        {categories.map(cat => (
                                            <button
                                                key={cat}
                                                onClick={() => setSelectedCategory(cat)}
                                                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all
                                                ${selectedCategory === cat
                                                        ? 'bg-primary text-white shadow-md'
                                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                                            >
                                                {t(`cat_${cat.toLowerCase()}`)}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex-1 overflow-y-auto pr-2 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 pb-4 custom-scrollbar">
                                    {filteredSymptoms.map((symptom) => {
                                        const isSelected = selectedSymptoms.includes(symptom.key);
                                        return (
                                            <motion.button
                                                key={symptom.key}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => toggleSymptom(symptom.key)}
                                                className={`p-3 rounded-xl border text-sm font-medium transition-all duration-200 flex items-center justify-between group
                          ${isSelected
                                                        ? 'bg-primary text-white border-primary shadow-md'
                                                        : 'bg-white text-gray-600 border-gray-100 hover:border-primary/30 hover:bg-blue-50/50'}`}
                                            >
                                                <span className="truncate mr-2">
                                                    {language === 'ar' ? (symptom.labelAr || symptom.label) : symptom.label}
                                                </span>
                                                {isSelected && <FaCheck className="text-white text-xs" />}
                                            </motion.button>
                                        );
                                    })}
                                </div>

                                <div className="mt-4 pt-4 border-t flex justify-between items-center">
                                    <button onClick={handleBack} className="px-6 py-3 text-gray-500 hover:text-gray-800 font-semibold">{t('scBack')}</button>
                                    <div className="text-sm text-gray-500">
                                        <span className="font-bold text-primary text-lg">{selectedSymptoms.length}</span> {t('scSelectedCount')}
                                    </div>
                                    <button
                                        onClick={submitAssessment}
                                        disabled={selectedSymptoms.length === 0 || loading}
                                        className="px-8 py-3 bg-green-500 text-white rounded-xl font-bold shadow-md hover:bg-green-600 disabled:opacity-50 flex items-center gap-2"
                                    >
                                        {loading ? t('analyzing') : t('analyzeNow')}
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 4: Results */}
                        {step === 4 && results && (
                            <motion.div
                                key="step4"
                                custom={direction}
                                variants={variants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{ duration: 0.3 }}
                                className="h-full flex flex-col items-center justify-center"
                            >
                                <div className="w-full max-w-2xl text-center space-y-6">

                                    {/* Disease Prediction */}
                                    <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                                        <h3 className="text-white/80 font-semibold mb-2 uppercase tracking-wide text-sm">{t('scPrediction')}</h3>
                                        <motion.div
                                            initial={{ scale: 0.5, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            transition={{ delay: 0.2, type: 'spring' }}
                                            className="text-4xl md:text-5xl font-bold mb-4"
                                        >
                                            {(() => {
                                                const rawDisease = results.disease.replace(/covid/i, 'Viral Infection').replace(/corona/i, 'Viral Infection');
                                                const translated = language === 'ar' ? (diseaseTranslations[rawDisease] || diseaseTranslations[results.disease] || rawDisease) : rawDisease;
                                                return translated;
                                            })()}
                                        </motion.div>
                                        <div className="inline-block px-4 py-1 bg-white/20 rounded-full text-sm backdrop-blur-sm">
                                            AI Assessment
                                        </div>
                                    </div>

                                    {/* Covid Risk */}
                                    {results.covid && (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className={`p-6 rounded-2xl border-l-8 shadow-sm text-left
                         ${results.covid.level === 'HIGH' ? 'bg-red-50 border-red-500' :
                                                    results.covid.level === 'MEDIUM' ? 'bg-yellow-50 border-yellow-500' : 'bg-green-50 border-green-500'}`}>
                                                <h4 className="font-bold text-lg mb-1">{language === 'ar' ? 'تحليل مخاطر العدوى' : 'Infection Risk Analysis'}</h4>
                                                <div className={`text-2xl font-bold ${results.covid.level === 'HIGH' ? 'text-red-600' :
                                                    results.covid.level === 'MEDIUM' ? 'text-yellow-600' : 'text-green-600'
                                                    }`}>
                                                    {results.covid.level}
                                                </div>
                                            </div>
                                            <div className="bg-gray-50 p-6 rounded-2xl text-left border-l-8 border-gray-200">
                                                <h4 className="font-bold text-lg mb-1">Probability</h4>
                                                <div className="text-2xl font-bold text-gray-700">
                                                    {(results.covid.probability * 100).toFixed(1)}%
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    <div className="mt-8">
                                        <p className="text-sm text-gray-400 mb-6">{t('disclaimer')}</p>
                                        <button
                                            onClick={() => { setStep(1); setSelectedSymptoms([]); setResults(null); }}
                                            className="px-8 py-3 border-2 border-gray-200 rounded-xl font-bold text-gray-600 hover:border-primary hover:text-primary transition flex items-center gap-2 mx-auto"
                                        >
                                            <FaRedo /> {t('scRetake')}
                                        </button>
                                    </div>

                                </div>
                            </motion.div>
                        )}

                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default SymptomChecker;
