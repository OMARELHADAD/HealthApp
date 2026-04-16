import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  en: {
    // Navigation
    home: 'Home',
    analysis: 'Analysis',
    about: 'About',
    tools: 'Tools',
    dashboard: 'Dashboard',
    login: 'Login',
    logout: 'Logout',
    signup: 'Sign Up',

    // Home Page
    heroTitle: 'MediScan AI',
    heroSubtitle: 'Smart Detection System',
    heroDescription: 'Advanced system for detecting chest diseases and viral infections using Artificial Intelligence\nTrained on more than one million real cases',
    startAnalysis: 'Start Analysis Now',
    learnMore: 'Learn More',
    casesTrained: 'Cases Trained',
    systemAccuracy: 'System Accuracy',
    medicalVariables: 'Medical Variables',
    whyCoviScan: 'Why MediScan AI?',
    aiAdvanced: 'Advanced AI',
    aiDescription: 'Random Forest algorithm trained on more than one million real cases',
    instantResults: 'Instant Results',
    instantDescription: 'Get results in seconds with accurate medical recommendations',
    secureFree: 'Secure & Free',
    secureDescription: 'Your data is fully protected and not saved or shared',
    comprehensiveAnalysis: 'Comprehensive Analysis',
    comprehensiveDescription: '13 medical variables for accurate and comprehensive health analysis',
    highAccuracy: 'High Accuracy',
    accuracyDescription: '96.51% accuracy rate with risk level determination',
    smartRecommendations: 'Smart Recommendations',
    recommendationsDescription: 'Customized medical recommendations based on your condition',
    readyToCheck: 'Ready to check your condition?',
    startNow: 'Start Now for Free',

    // Analysis/Scan Page
    analysisTitle: 'Chest Scan Analysis',
    analysisSubtitle: 'Enter medical data to get instant analysis',
    medicalInfo: 'Medical Information',
    allFieldsRequired: 'All fields required',
    personalInfo: 'Personal Information',
    gender: 'Gender',
    age: 'Age',
    patientType: 'Patient Type',
    respiratorySymptoms: 'Respiratory Symptoms',
    pneumonia: 'Pneumonia',
    copd: 'COPD',
    asthma: 'Asthma',
    chronicDiseases: 'Chronic Diseases',
    diabetes: 'Diabetes',
    hypertension: 'Hypertension',
    cardiovascular: 'Heart Disease',
    otherConditions: 'Other Conditions',
    obesity: 'Obesity',
    renalChronic: 'Chronic Kidney Failure',
    immuneSuppression: 'Immune Suppression',
    tobacco: 'Tobacco',
    male: 'Male',
    female: 'Female',
    yes: 'Yes',
    no: 'No',
    outpatient: 'Outpatient',
    hospitalized: 'Hospitalized',
    analyzeNow: 'Analyze Now',
    analyzing: 'Analyzing...',
    resultTitle: 'Analysis Result',
    positive: 'Positive',
    negative: 'Negative',
    probability: 'Probability',
    riskLevel: 'Risk Level',
    recommendation: 'Recommendation',
    high: 'High',
    medium: 'Medium',
    low: 'Low',
    disclaimer: 'Note: This result is for diagnostic assistance only. You should consult a doctor and perform a PCR test to confirm.',

    // Dashboard
    welcome: 'Welcome',
    controlPanel: 'Control Panel',
    newAnalysis: 'New Analysis',
    totalAnalyses: 'Total Analyses',
    monthlyAnalyses: 'Monthly Analyses',
    averageProbability: 'Average Probability',
    riskDistribution: 'Risk Level Distribution',
    latestAnalysis: 'Latest Analysis',
    analysisHistory: 'Analysis History',
    viewAll: 'View All',
    noAnalyses: 'No previous analyses',
    startFirstAnalysis: 'Start First Analysis',
    noDataYet: 'No data yet',
    startAnalysisToSee: 'Start creating a new analysis to see statistics',

    // About Page
    aboutTitle: 'About MediScan AI',
    aboutSubtitle: 'Smart Chest Disease Detection System using AI',
    ourVision: 'Our Vision',
    visionText: 'Providing a smart and free tool to help in early detection of lung abnormalities and viral probabilities, contributing to faster appropriate medical decisions.',
    technology: 'Technology Used',
    algorithm: 'Algorithm',
    trainingData: 'Training Data',
    accuracy: 'Accuracy',
    variables: 'Variables',
    backend: 'Backend',
    frontend: 'Frontend',
    importantNotice: 'Important Notice',
    noticeText: 'This system is for diagnostic assistance only\n- Not a substitute for actual medical examination (PCR)\n- You should consult a doctor if symptoms appear\n- Results are for guidance only and not a final diagnosis\n- Do not make medical decisions based on the result alone',
    variablesUsed: 'Variables Used',
    privacy: 'Privacy & Security',
    privacyText: '✅ No personal data is saved\n✅ Analysis is done locally\n✅ No registration or accounts required\n✅ 100% free without ads',
    statistics: 'Statistics',
    trainingCases: 'Training Cases',
    modelAccuracy: 'Model Accuracy',
    medicalVariable: 'Medical Variable',
    analysisSpeed: 'Analysis Speed',
    readyToTry: 'Ready to try?',

    // Tools Page
    toolsTitle: 'Tools & Utilities',
    toolsSubtitle: 'Additional tools to help you with prevention and monitoring',
    comingSoon: 'Coming Soon!',
    note: 'Note',
    toolsNote: 'Some tools are still under development and will be available soon. We are constantly working on improving the services provided.',

    // Tool Cards
    tool_risk_title: 'Risk Calculator',
    tool_risk_desc: 'Calculate your personal risk level based on multiple factors',
    tool_risk_btn: 'Start Calculation',

    tool_symptoms_title: 'Symptom Tracker',
    tool_symptoms_desc: 'Log your symptoms daily and track their progression over time',
    tool_symptoms_btn: 'Log Symptoms',

    tool_schedule_title: 'Checkup Scheduler',
    tool_schedule_desc: 'Smart reminders for periodic checkup appointments',
    tool_schedule_btn: 'Add Appointment',

    tool_meds_title: 'Medication Guide',
    tool_meds_desc: 'Information about available medications and treatments',
    tool_meds_btn: 'View Guide',

    tool_centers_title: 'Testing Centers',
    tool_centers_desc: 'Find the nearest accredited testing center in your area',
    tool_centers_btn: 'Search Now',

    tool_app_title: 'Mobile App',
    tool_app_desc: 'Download the app for mobile use',
    tool_app_btn: 'Download',

    tool_alerts_title: 'Smart Alerts',
    tool_alerts_desc: 'Receive alerts about the latest developments and guidelines',
    tool_alerts_btn: 'Enable Alerts',

    tool_stats_title: 'Statistics',
    tool_stats_desc: 'Updated global and local reports and statistics',
    tool_stats_btn: 'View Statistics',

    tool_consult_title: 'Medical Consultation',
    tool_consult_desc: 'Connect with specialized doctors online',
    tool_consult_btn: 'Start Consultation',

    tool_library_title: 'Medical Library',
    tool_library_desc: 'Reliable scientific articles and research',
    tool_library_btn: 'Browse Library',

    tool_courses_title: 'Awareness Courses',
    tool_courses_desc: 'Free courses on prevention and dealing with the virus',
    tool_courses_btn: 'Register Now',

    tool_community_title: 'Support Community',
    tool_community_desc: 'Join a community of people sharing your experience',
    tool_community_btn: 'Join Now',

    // Auth
    email: 'Email',
    password: 'Password',
    name: 'Name',
    confirmPassword: 'Confirm Password',
    rememberMe: 'Remember me',
    forgotPassword: 'Forgot password?',
    dontHaveAccount: "Don't have an account yet?",
    alreadyHaveAccount: 'Already have an account?',
    signIn: 'Sign in',
    loading: 'Loading...',
    creatingAccount: 'Creating account...',
    loggingIn: 'Logging in...',

    // Common
    error: 'Error',
    anErrorOccurred: 'An error occurred',
    retry: 'Retry',
    backToLogin: 'Back to Login',
    close: 'Close',
    allRightsReserved: 'All rights reserved',
    quickLinks: 'Quick Links',
    information: 'Information',
    free: 'Free',
    legal: 'Legal',
    privacyPolicy: 'Privacy Policy',
    termsOfService: 'Terms of Service',
    disclaimerText: 'This tool is for educational and screening purposes only. Always consult a healthcare professional for medical advice.',

    // Auth Validation & Placeholders
    enterEmail: 'Enter email',
    enterPassword: 'Enter password',
    chooseName: 'Choose a name',
    confirmPasswordPlaceholder: 'Confirm password',
    nameRequired: 'Name is required',
    nameLength: 'Name must be at least 2 characters',
    emailRequired: 'Email is required',
    emailInvalid: 'Please enter a valid email address',
    passwordRequired: 'Password is required',
    passwordShort: 'Password must be at least 6 characters',
    confirmPasswordRequired: 'Please confirm your password',
    passwordMismatch: 'Passwords do not match',
    loginFailed: 'Login failed. Please check your credentials.',
    registrationFailed: 'Registration failed. Please try again.',
    symptomCheckerShort: 'Symptom Checker',

    // Symptom Checker & Wizard
    symptomCheckerTitle: 'Smart Symptom Checker',
    symptomCheckerSubtitle: 'Analyze your symptoms using advanced AI',
    step1Start: 'Start Check',
    step2Patient: 'Patient Info',
    step3Symptoms: 'Symptoms',
    step4Result: 'Results',

    // Step 1
    scIntroTitle: 'Check Your Health Status',
    scIntroDesc: 'Our AI-powered system analyzes your symptoms to provide a preliminary assessment. Please answer all questions accurately.',
    scStartBtn: 'Start Assessment',

    // Step 2 (Vitals/Patient)
    scAge: 'Age',
    scGender: 'Gender',
    scVitals: 'Vital Signs',
    scHighTemp: 'Do you have a high fever (>38°C)?',
    scTempC: 'Temperature (°C)',
    scHighBP: 'Do you have high blood pressure history?',
    scSysBP: 'Systolic BP',
    scDiaBP: 'Diastolic BP',
    scO2: 'Oxygen Saturation (SpO2 %)',
    scTravel: 'Have you traveled recently?',
    scContact: 'Contact with confirmed case?',
    scDaysAgo: 'Days ago',

    // Step 3 (Symptoms)
    scSelectSymptoms: 'Select Your Symptoms',
    scSearchSymptoms: 'Search symptoms...',
    scNoSymptomsSelected: 'No symptoms selected',
    scSelectedCount: 'selected',
    scNext: 'Next Step',
    scBack: 'Back',

    // Symptoms List
    sym_fever: 'Fever',
    sym_dry_cough: 'Dry Cough',
    sym_shortness_of_breath: 'Shortness of Breath',
    sym_chest_tightness: 'Chest Tightness',
    sym_fatigue: 'Fatigue',
    sym_sore_throat: 'Sore Throat',
    sym_runny_stuffy_nose: 'Runny/Stuffy Nose',
    sym_sneezing: 'Sneezing',
    sym_hoarse_voice: 'Hoarse Voice',
    sym_headache: 'Headache',
    sym_loss_smell: 'Loss of Smell',
    sym_loss_taste: 'Loss of Taste',
    sym_dizziness: 'Dizziness',
    sym_body_aches: 'Body Aches',
    sym_joint_pain: 'Joint Pain',
    sym_nausea: 'Nausea',
    sym_vomiting: 'Vomiting',
    sym_diarrhea: 'Diarrhea',
    sym_stomach_pain: 'Stomach Pain',
    sym_chills: 'Chills',

    // Symptom Categories
    cat_all: 'All',
    cat_skin: 'Skin',
    cat_respiratory: 'Respiratory',
    cat_digestive: 'Digestive',
    cat_general: 'General',
    cat_pain: 'Pain',
    cat_neurological: 'Neurological',
    cat_urinary: 'Urinary',
    cat_circulatory: 'Circulatory',

    // Scan Page
    scanTitle: 'X-Ray Analysis',
    scanSubtitle: 'Upload a chest X-ray image for AI-powered diagnosis',
    dragDropText: 'Drag and drop image here',
    orText: 'or',
    chooseFileBtn: 'Choose image from device',
    supportedFormats: 'Supported formats: JPG, JPEG, PNG',
    removeImage: 'Remove Image',
    analyzeBtn: 'Analyze Image',
    analyzingBtn: 'Analyzing...',
    resultTitle: 'Analysis Result',
    diagnosisLabel: 'Diagnosis:',
    confidenceLabel: 'Confidence Level:',
    allProbabilities: 'All Probabilities:',
    warningTitle: 'Important Notice:',
    warningText: 'This system is a diagnostic aid only and not a substitute for medical examination. Please consult a doctor for an accurate diagnosis.',

    // Disease Names
    dis_covid: 'COVID-19',
    dis_normal: 'Normal',
    dis_lung_opacity: 'Lung Opacity',
    dis_viral_pneumonia: 'Viral Pneumonia',
    dis_error_invalid_file: 'Please select a valid image (PNG, JPG, JPEG)',
    dis_error_no_file: 'Please select an image first',
    dis_error_generic: 'Analysis failed. Please try again',

    // Results
    scResultTitle: 'Assessment Result',
    scPrediction: 'Predicted Condition',
    scConfidence: 'AI Confidence',
    scAdvice: 'Medical Advice',
    scRetake: 'Check Another Patient',
  },
  ar: {
    // Navigation
    home: 'الرئيسية',
    analysis: 'التحليل',
    about: 'عن النظام',
    tools: 'الأدوات',
    dashboard: 'لوحة التحكم',
    login: 'تسجيل الدخول',
    logout: 'تسجيل الخروج',
    signup: 'إنشاء حساب',

    // Home Page
    heroTitle: 'MediScan AI',
    heroSubtitle: 'نظام الكشف الذكي',
    heroDescription: 'نظام متقدم للكشف عن أمراض الصدر والعدوى الفيروسية باستخدام الذكاء الاصطناعي\nمدرب على أكثر من مليون حالة حقيقية',
    startAnalysis: 'ابدأ التحليل الآن',
    learnMore: 'اعرف المزيد',
    casesTrained: 'حالة مدرب عليها',
    systemAccuracy: 'دقة النظام',
    medicalVariables: 'متغير طبي',
    whyCoviScan: 'لماذا MediScan AI؟',
    aiAdvanced: 'ذكاء اصطناعي متقدم',
    aiDescription: 'خوارزمية Random Forest مدربة على أكثر من مليون حالة حقيقية',
    instantResults: 'نتائج فورية',
    instantDescription: 'احصل على النتيجة في ثوانٍ معدودة مع توصيات طبية دقيقة',
    secureFree: 'آمن ومجاني',
    secureDescription: 'بياناتك محمية بالكامل ولا يتم حفظها أو مشاركتها',
    comprehensiveAnalysis: 'تحليل شامل',
    comprehensiveDescription: '13 متغير طبي لتحليل دقيق وشامل للحالة الصحية',
    highAccuracy: 'دقة عالية',
    accuracyDescription: 'نسبة دقة 96.51% مع تحديد مستوى الخطورة',
    smartRecommendations: 'توصيات ذكية',
    recommendationsDescription: 'توصيات طبية مخصصة بناءً على حالتك',
    readyToCheck: 'جاهز لفحص حالتك؟',
    startNow: 'ابدأ الآن مجاناً',

    // Analysis/Scan Page
    analysisTitle: 'تحليل الصور الإشعاعية',
    analysisSubtitle: 'أدخل البيانات الطبية للحصول على تحليل فوري',
    medicalInfo: 'المعلومات الطبية',
    allFieldsRequired: 'جميع الحقول مطلوبة',
    personalInfo: 'المعلومات الشخصية',
    gender: 'الجنس',
    age: 'العمر',
    patientType: 'نوع المريض',
    respiratorySymptoms: 'الأعراض التنفسية',
    pneumonia: 'التهاب رئوي',
    copd: 'انسداد رئوي (COPD)',
    asthma: 'ربو',
    chronicDiseases: 'الأمراض المزمنة',
    diabetes: 'سكري',
    hypertension: 'ضغط الدم',
    cardiovascular: 'أمراض القلب',
    otherConditions: 'حالات أخرى',
    obesity: 'سمنة',
    renalChronic: 'فشل كلوي مزمن',
    immuneSuppression: 'ضعف المناعة',
    tobacco: 'التدخين',
    male: 'ذكر',
    female: 'أنثى',
    yes: 'نعم',
    no: 'لا',
    outpatient: 'خارجي (Outpatient)',
    hospitalized: 'داخلي (Hospitalized)',
    analyzeNow: 'تحليل الآن',
    analyzing: 'جاري التحليل...',
    resultTitle: 'نتيجة التحليل',
    positive: 'إيجابي',
    negative: 'سلبي',
    probability: 'الاحتمالية',
    riskLevel: 'مستوى الخطورة',
    recommendation: 'التوصية',
    high: 'مرتفع',
    medium: 'متوسط',
    low: 'منخفض',
    disclaimer: 'تنبيه: هذه النتيجة مساعدة تشخيصية فقط. يجب استشارة الطبيب وإجراء فحص PCR للتأكد.',

    // Dashboard
    welcome: 'مرحباً',
    controlPanel: 'لوحة التحكم',
    newAnalysis: 'تحليل جديد',
    totalAnalyses: 'إجمالي التحليلات',
    monthlyAnalyses: 'تحليلات الشهر',
    averageProbability: 'متوسط الاحتمالية',
    riskDistribution: 'توزيع مستويات الخطورة',
    latestAnalysis: 'آخر تحليل',
    analysisHistory: 'سجل التحليلات',
    viewAll: 'عرض الكل',
    noAnalyses: 'لا توجد تحليلات سابقة',
    startFirstAnalysis: 'ابدأ أول تحليل',
    noDataYet: 'لا توجد بيانات بعد',
    startAnalysisToSee: 'ابدأ بإنشاء تحليل جديد لرؤية الإحصائيات',

    // About Page
    aboutTitle: 'عن MediScan AI',
    aboutSubtitle: 'نظام الكشف الذكي عن أمراض الصدر بالذكاء الاصطناعي',
    ourVision: 'رؤيتنا',
    visionText: 'تقديم أداة ذكية ومجانية للمساعدة في الكشف المبكر عن التشوهات الرئوية واحتمالية العدوى، مما يساهم في سرعة اتخاذ القرارات الطبية المناسبة.',
    technology: 'التقنية المستخدمة',
    algorithm: 'خوارزمية',
    trainingData: 'البيانات التدريبية',
    accuracy: 'الدقة',
    variables: 'المتغيرات',
    backend: 'Backend',
    frontend: 'Frontend',
    importantNotice: 'تنويه مهم',
    noticeText: 'هذا النظام مساعد تشخيصي فقط\n- ليس بديلاً عن الفحص الطبي الفعلي (PCR)\n- يجب استشارة الطبيب في حالة ظهور أعراض\n- النتائج للإرشاد فقط وليست تشخيصاً نهائياً\n- لا تتخذ قرارات طبية بناءً على النتيجة وحدها',
    variablesUsed: 'المتغيرات المستخدمة',
    privacy: 'الخصوصية والأمان',
    privacyText: '✅ لا يتم حفظ أي بيانات شخصية\n✅ التحليل يتم محلياً\n✅ لا تسجيل أو حسابات مطلوبة\n✅ مجاني 100% بدون إعلانات',
    statistics: 'الإحصائيات',
    trainingCases: 'حالة تدريبية',
    modelAccuracy: 'دقة النموذج',
    medicalVariable: 'متغير طبي',
    analysisSpeed: 'سرعة التحليل',
    readyToTry: 'جاهز للتجربة؟',

    // Tools Page
    toolsTitle: 'الأدوات والمساعدات',
    toolsSubtitle: 'أدوات إضافية لمساعدتك في الوقاية والمتابعة',
    comingSoon: 'قريباً!',
    note: 'ملاحظة',
    toolsNote: 'بعض الأدوات ما زالت قيد التطوير وستكون متاحة قريباً. نحن نعمل باستمرار على تحسين الخدمات المقدمة.',

    // Tool Cards
    tool_risk_title: 'حاسبة المخاطر',
    tool_risk_desc: 'احسب مستوى خطورتك الشخصي للإصابة بناءً على عدة عوامل',
    tool_risk_btn: 'ابدأ الحساب',

    tool_symptoms_title: 'متتبع الأعراض',
    tool_symptoms_desc: 'سجل أعراضك يومياً وتابع تطورها عبر الوقت',
    tool_symptoms_btn: 'سجل الأعراض',

    tool_schedule_title: 'جدولة الفحوصات',
    tool_schedule_desc: 'تنبيهات ذكية لمواعيد الفحص الدوري',
    tool_schedule_btn: 'إضافة موعد',

    tool_meds_title: 'دليل الأدوية',
    tool_meds_desc: 'معلومات عن الأدوية والعلاجات المتاحة',
    tool_meds_btn: 'عرض الدليل',

    tool_centers_title: 'مراكز الفحص',
    tool_centers_desc: 'اعثر على أقرب مركز فحص معتمد في منطقتك',
    tool_centers_btn: 'ابحث الآن',

    tool_app_title: 'تطبيق الجوال',
    tool_app_desc: 'حمّل التطبيق للاستخدام على الهاتف',
    tool_app_btn: 'التحميل',

    tool_alerts_title: 'التنبيهات الذكية',
    tool_alerts_desc: 'استقبل تنبيهات عن آخر التطورات والإرشادات',
    tool_alerts_btn: 'تفعيل التنبيهات',

    tool_stats_title: 'الإحصائيات',
    tool_stats_desc: 'تقارير وإحصائيات عالمية ومحلية محدثة',
    tool_stats_btn: 'عرض الإحصائيات',

    tool_consult_title: 'استشارة طبية',
    tool_consult_desc: 'تواصل مع أطباء متخصصين أونلاين',
    tool_consult_btn: 'ابدأ الاستشارة',

    tool_library_title: 'المكتبة الطبية',
    tool_library_desc: 'مقالات وأبحاث علمية موثوقة',
    tool_library_btn: 'تصفح المكتبة',

    tool_courses_title: 'دورات توعوية',
    tool_courses_desc: 'دورات مجانية عن الوقاية والتعامل مع الفيروس',
    tool_courses_btn: 'سجل الآن',

    tool_community_title: 'مجتمع الدعم',
    tool_community_desc: 'انضم لمجتمع من الأشخاص الذين يشاركونك التجربة',
    tool_community_btn: 'انضم الآن',

    // Auth
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    name: 'الاسم',
    confirmPassword: 'تأكيد كلمة المرور',
    rememberMe: 'تذكرني',
    forgotPassword: 'نسيت كلمة المرور؟',
    dontHaveAccount: 'ليس لديك حساب بعد؟',
    alreadyHaveAccount: 'لديك حساب بالفعل؟',
    signIn: 'تسجيل الدخول',
    loading: 'جاري التحميل...',
    creatingAccount: 'جاري إنشاء الحساب...',
    loggingIn: 'جاري تسجيل الدخول...',

    // Common
    error: 'خطأ',
    anErrorOccurred: 'حدث خطأ',
    retry: 'إعادة المحاولة',
    backToLogin: 'العودة إلى تسجيل الدخول',
    close: 'إغلاق',
    allRightsReserved: 'جميع الحقوق محفوظة',
    quickLinks: 'روابط سريعة',
    information: 'معلومات',
    free: 'مجاني',
    legal: 'قانوني',
    privacyPolicy: 'سياسة الخصوصية',
    termsOfService: 'شروط الخدمة',
    disclaimerText: 'هذه الأداة للأغراض التعليمية والفحص الأولي فقط. استشر دائمًا أخصائي الرعاية الصحية للحصول على المشورة الطبية.',

    // Auth Validation & Placeholders
    enterEmail: 'أدخل البريد الإلكتروني',
    enterPassword: 'أدخل كلمة المرور',
    chooseName: 'اختر اسماً',
    confirmPasswordPlaceholder: 'تأكيد كلمة المرور',
    nameRequired: 'الاسم مطلوب',
    nameLength: 'يجب أن يتكون الاسم من حرفين على الأقل',
    emailRequired: 'البريد الإلكتروني مطلوب',
    emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح',
    passwordRequired: 'كلمة المرور مطلوبة',
    passwordShort: 'يجب أن تكون كلمة المرور 6 أحرف على الأقل',
    confirmPasswordRequired: 'يرجى تأكيد كلمة المرور',
    passwordMismatch: 'كلمات المرور غير متطابقة',
    loginFailed: 'فشل تسجيل الدخول. يرجى التحقق من بياناتك.',
    registrationFailed: 'فشل إنشاء الحساب. يرجى المحاولة مرة أخرى.',
    symptomCheckerShort: 'فاحص الأعراض',

    // Symptom Checker & Wizard
    symptomCheckerTitle: 'فاحص الأعراض الذكي',
    symptomCheckerSubtitle: 'حلل أعراضك باستخدام الذكاء الاصطناعي المتقدم',
    step1Start: 'البدء',
    step2Patient: 'بيانات المريض',
    step3Symptoms: 'الأعراض',
    step4Result: 'النتيجة',

    // Step 1
    scIntroTitle: 'افحص حالتك الصحية',
    scIntroDesc: 'يقوم نظامنا المدعوم بالذكاء الاصطناعي بتحليل أعراضك لتقديم تقييم أولي. يرجى الإجابة على جميع الأسئلة بدقة.',
    scStartBtn: 'ابدأ التقييم',

    // Step 2 (Vitals/Patient)
    scAge: 'العمر',
    scGender: 'الجنس',
    scVitals: 'العلامات الحيوية',
    scHighTemp: 'هل تعاني من حرارة مرتفعة (>38)؟',
    scTempC: 'درجة الحرارة (مئوية)',
    scHighBP: 'هل لديك تاريخ مع ضغط الدم؟',
    scSysBP: 'الضغط الانقباضي',
    scDiaBP: 'الضغط الانبساطي',
    scO2: 'تشبع الأكسجين (SpO2 %)',
    scTravel: 'هل سافرت مؤخراً؟',
    scContact: 'مخالطة حالة مؤكدة؟',
    scDaysAgo: 'يوماً',

    // Step 3 (Symptoms)
    scSelectSymptoms: 'اختر الأعراض التي تشعر بها',
    scSearchSymptoms: 'ابحث عن عرض...',
    scNoSymptomsSelected: 'لم يتم اختيار أعراض',
    scSelectedCount: 'تم اختياره',
    scNext: 'الخطوة التالية',
    scBack: 'رجوع',

    // Symptoms List
    sym_fever: 'حمى / حرارة',
    sym_dry_cough: 'سعال جاف',
    sym_shortness_of_breath: 'ضيق في التنفس',
    sym_chest_tightness: 'ألم أو ضيق بالصدر',
    sym_fatigue: 'إعياء شديد',
    sym_sore_throat: 'احتقان الحلق',
    sym_runny_stuffy_nose: 'سيلان / انسداد الأنف',
    sym_sneezing: 'عطاس',
    sym_hoarse_voice: 'بحة في الصوت',
    sym_headache: 'صداع',
    sym_loss_smell: 'فقدان حاسة الشم',
    sym_loss_taste: 'فقدان حاسة التذوق',
    sym_dizziness: 'دوخة',
    sym_body_aches: 'آلام بالجسم والعضلات',
    sym_joint_pain: 'آلام المفاصل',
    sym_nausea: 'غثيان',
    sym_vomiting: 'قيء',
    sym_diarrhea: 'إسهال',
    sym_stomach_pain: 'ألم بالمعدة',
    sym_chills: 'قشعريرة',

    // Symptom Categories
    cat_all: 'الكل',
    cat_skin: 'الجلدية',
    cat_respiratory: 'التنفسية',
    cat_digestive: 'الهضمية',
    cat_general: 'عامة',
    cat_pain: 'الألم',
    cat_neurological: 'العصبية',
    cat_urinary: 'البولية',
    cat_circulatory: 'الدورية',

    // Scan Page
    scanTitle: 'تحليل صور الأشعة',
    scanSubtitle: 'ارفع صورة أشعة الصدر للحصول على تشخيص بالذكاء الاصطناعي',
    dragDropText: 'اسحب وأفلت الصورة هنا',
    orText: 'أو',
    chooseFileBtn: 'اختر صورة من جهازك',
    supportedFormats: 'الصيغ المدعومة: JPG, JPEG, PNG',
    removeImage: 'إزالة الصورة',
    analyzeBtn: 'تحليل الصورة',
    analyzingBtn: 'جاري التحليل...',
    resultTitle: 'نتيجة التحليل',
    diagnosisLabel: 'التشخيص:',
    confidenceLabel: 'مستوى الثقة:',
    allProbabilities: 'جميع الاحتمالات:',
    warningTitle: 'تنبيه مهم:',
    warningText: 'هذا النظام مساعد تشخيصي فقط وليس بديلاً عن الفحص الطبي. يُرجى استشارة الطبيب للحصول على تشخيص دقيق.',

    // Disease Names
    dis_covid: 'التهاب رئوي فيروسي (COVID-19)',
    dis_normal: 'رئتان سليمتان',
    dis_lung_opacity: 'تعتيم رئوي',
    dis_viral_pneumonia: 'التهاب رئوي فيروسي',
    dis_error_invalid_file: 'يرجى اختيار صورة صالحة (PNG, JPG, JPEG)',
    dis_error_no_file: 'يرجى اختيار صورة أولاً',
    dis_error_generic: 'فشل التحليل. يرجى المحاولة مرة أخرى',

    // Results
    scResultTitle: 'نتيجة التقييم',
    scPrediction: 'الحالة المتوقعة',
    scConfidence: 'دقة الذكاء الاصطناعي',
    scAdvice: 'النصيحة الطبية',
    scRetake: 'فحص مريض آخر',
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    // Get saved language preference or default to Arabic
    const saved = localStorage.getItem('language');
    return saved || 'ar';
  });

  useEffect(() => {
    // Save language preference
    localStorage.setItem('language', language);
    // Update HTML dir and lang attributes
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key) => {
    return translations[language][key] || key;
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ar' ? 'en' : 'ar');
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
