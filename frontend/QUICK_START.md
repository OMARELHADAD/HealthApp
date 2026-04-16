# CoviScan - دليل التشغيل السريع

## ✅ تم الربط الكامل!

### 🎯 Backend APIs (موجودة الآن):
- ✅ `/auth/register` - تسجيل جديد
- ✅ `/auth/login` - تسجيل دخول
- ✅ `/auth/me` - معلومات المستخدم
- ✅ `/dashboard/stats` - الإحصائيات
- ✅ `/dashboard/predictions` - السجل
- ✅ `/predict-image` - التحليل (مع حفظ)

### 🎨 React Pages (محدثة):
- ✅ Scan.jsx - تحميل صور (ليس 13 متغير)
- ✅ Login/Signup - شغالين
- ✅ Dashboard - يعرض البيانات

---

## 🚀 التشغيل

### 1. Backend:
```bash
.venv\Scripts\python.exe -m uvicorn app_image_pytorch:app --port 8000
```

### 2. React (نافذة جديدة):
```bash
cd react-frontend
npm install  # أول مرة فقط
npm run dev
```

افتح: **http://localhost:5173**

---

## 📱 الاستخدام

1. سجل حساب جديد (Signup)
2. سجل دخول (Login)
3. ارفع صورة أشعة (Scan)
4. شاهد الإحصائيات (Dashboard)

**كل شيء متصل ويشتغل! 🎉**

