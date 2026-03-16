# بقالة — Baqqala App MVP

> تطبيق Hyperlocal لتوصيل البقالة من أقرب متجر في الحي

---

## نظرة عامة

**بقالة** هو تطبيق موبايل يربط سكان الأحياء بأقرب بقالة لتوصيل الاحتياجات اليومية بأسرع وقت. يستهدف المشروع السوق السعودي ويبدأ من حي واحد في الرياض كـ MVP.

---

## المكونات

| المكوّن | الوصف |
|---------|-------|
| **تطبيق العميل** | React Native (Expo) — iOS & Android |
| **لوحة البقالة** | نفس التطبيق، شاشات منفصلة |
| **قاعدة البيانات** | انظر `/docs/DATABASE_SCHEMA.md` |
| **API** | انظر `/docs/API_DOCUMENTATION.md` |

---

## الشاشات المنجزة (MVP)

### تطبيق العميل ✅
- Splash Screen
- Onboarding (3 slides)
- تسجيل الدخول برقم الجوال + OTP
- الصفحة الرئيسية (الموقع، بحث، quick order، تصنيفات، بقالات)
- قائمة البقالات (فلتر، بحث)
- صفحة البقالة (hero header، منتجات، تصنيفات)
- السلة
- الدفع والعنوان
- تتبع الطلب (live status flow)
- سجل الطلبات
- الملف الشخصي

### لوحة البقالة ✅
- تسجيل دخول الشريك
- لوحة التحكم (طلبات جديدة، جارية، إحصائيات)
- قبول/رفض الطلبات
- تفاصيل الطلب + تحديث الحالة
- قائمة الطلبات (بتصنيفات)
- إدارة المنتجات (تفعيل/تعطيل)

---

## التقنيات المستخدمة

```
React Native (Expo ~50)
@react-navigation/native-stack
@react-navigation/bottom-tabs
react-native-safe-area-context
expo-location
```

---

## تشغيل المشروع

```bash
# تثبيت المكتبات
npm install

# تشغيل على iOS
npm run ios

# تشغيل على Android
npm run android

# تشغيل على الويب (للمعاينة)
npm run web
```

---

## هيكل المشروع

```
baqqala/
├── App.js                          # Entry point
├── app.json                        # Expo config
├── src/
│   ├── constants/
│   │   ├── colors.js               # Color palette
│   │   └── theme.js                # Spacing, radius, fonts, RTL
│   ├── context/
│   │   ├── AppContext.js           # User, orders, addresses state
│   │   └── CartContext.js          # Cart state management
│   ├── data/
│   │   └── mockData.js             # Mock stores, products, orders
│   ├── navigation/
│   │   └── CustomerNavigator.js    # Stack + Tab navigators
│   ├── components/
│   │   ├── StoreCard.js            # Saudi grocery-inspired store card
│   │   ├── ProductCard.js          # Product with add/remove controls
│   │   ├── CartButton.js           # Floating cart button
│   │   ├── OrderStatusBadge.js     # Status chip component
│   │   └── Header.js               # Reusable header
│   └── screens/
│       ├── customer/               # All customer-facing screens
│       └── store/                  # Store partner panel screens
├── docs/
│   ├── DATABASE_SCHEMA.md
│   └── API_DOCUMENTATION.md
└── assets/                         # Icons, splash images
```

---

## الهوية البصرية

| العنصر | القيمة |
|--------|--------|
| اللون الأساسي | `#1B8A3C` (أخضر محلي) |
| اللون الثانوي | `#FFFFFF`, `#F6F7F9` |
| لون التنبيهات | `#E74C3C`, `#F39C12` |
| الاتجاه | RTL (عربي كامل) |
| الطابع | Saudi Local + Modern Clean |

---

## خريطة التطوير

### النسخة 1.0 (MVP) — الحالية ✅
- تطبيق العميل الكامل
- لوحة البقالة الأساسية
- Mock data للتجربة

### النسخة 1.5 (قريبًا)
- Backend API (Node.js / Supabase)
- OTP حقيقي (Unifonic / Taqnyat)
- بيانات حقيقية من قاعدة البيانات
- Push notifications
- خرائط حقيقية (Google Maps / MapBox)

### النسخة 2.0 (مستقبلاً)
- تتبع المندوب على الخريطة
- تقييم الطلبات
- كوبونات وخصومات
- جدولة الطلبات
- محفظة داخل التطبيق
- لوحة Admin

---

## للتجربة

1. افتح التطبيق → شاشة Splash → Onboarding
2. سجّل بأي رقم جوال + أي 4 أرقام OTP
3. تصفح البقالات القريبة → اختر بقالة → أضف منتجات
4. اكمل الطلب → تابع حالة التوصيل (تتقدم تلقائيًا للتجربة)
5. لدخول لوحة البقالة: الملف الشخصي → لوحة تحكم البقالة

---

**بقالة** — كل احتياجك اليومي من الحي 🛒
