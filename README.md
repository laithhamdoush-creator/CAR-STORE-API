# AutoVault - مشروع معرض سيارات (Car Store API)

المشروع من تنفيذ: [LAITH THAAER HAMDOUSH]

## فكرة المشروع

AutoVault هو API لمعرض سيارات. أي شخص يقدر يتصفح السيارات ويبحث ويفلتر. والمستخدم المسجّل يقدر يحجز موعد تجربة قيادة ويتابع طلباته. أما المدير (admin) فيقدر يضيف سيارات ويعدّلها ويحذفها، ويدير طلبات تجربة القيادة، ويشوف إحصائيات المعرض.

## التقنيات المستخدمة

- Node.js و Express
- MongoDB مع Mongoose
- JWT للتسجيل والحماية
- bcryptjs لتشفير كلمات المرور
- dotenv لملف الإعدادات
- cors

## طريقة التشغيل

1. تثبيت الحزم:

```bash
npm install
```

2. إنشاء ملف `.env` (انسخه من `.env.example`) وتعبئة القيم:

```
PORT=3000
NODE_ENV=development
MONGO_URI=رابط_قاعدة_البيانات
JWT_SECRET=أي_نص_سري_طويل
JWT_EXPIRES_IN=7d
ADMIN_EMAIL=ايميل_الادمن
ADMIN_PASSWORD=كلمة_سر_الادمن
```

3. إضافة بيانات تجريبية (أدمن + مستخدم + سيارات):

```bash
npm run seed
```

4. تشغيل السيرفر:

```bash
npm run dev
```

بعد التشغيل بيظهر `Server running on port 3000`، وتقدر تفتح `http://localhost:3000`.

## الحسابات التجريبية

- الأدمن: الإيميل وكلمة السر اللي مكتوبين في `.env` (`ADMIN_EMAIL` و `ADMIN_PASSWORD`).
- المستخدم العادي: موجود في ملف `seed.js`.

## كيف أستخدم التوكن

بعد تسجيل الدخول بيرجع `token`. بنضيفه في الـ Headers لكل طلب محمي:

```
Authorization: Bearer <token>
```

## المسارات (Endpoints)

### المصادقة `/api/auth`

| الطريقة | المسار | من يقدر يستخدمه | الوظيفة |
|---|---|---|---|
| POST | `/signup` | الجميع | إنشاء حساب جديد |
| POST | `/login` | الجميع | تسجيل الدخول وإرجاع التوكن |
| POST | `/logout` | الجميع | تسجيل الخروج |
| GET | `/profile` | مستخدم مسجّل | عرض بياناتي |
| PUT | `/profile` | مستخدم مسجّل | تعديل الاسم والهاتف والصورة |

### السيارات `/api/cars`

| الطريقة | المسار | من يقدر يستخدمه | الوظيفة |
|---|---|---|---|
| GET | `/` | الجميع | عرض السيارات مع فلترة وبحث وترتيب |
| GET | `/featured` | الجميع | السيارات المميزة |
| GET | `/:id` | الجميع | تفاصيل سيارة |
| POST | `/` | أدمن | إضافة سيارة |
| PUT | `/:id` | أدمن | تعديل سيارة |
| DELETE | `/:id` | أدمن | حذف سيارة |
| PATCH | `/:id/availability` | أدمن | تغيير حالة التوفر (متاحة أو مباعة) |

خيارات الفلترة في `GET /api/cars`:
`brand` و `condition` و `transmission` و `fuelType` و `minPrice` و `maxPrice` و `search` و `sort` (`price_asc` أو `price_desc` أو `newest`) و `page` و `limit`

مثال:

```
/api/cars?brand=BMW&condition=Used&maxPrice=90000&sort=price_asc&page=1&limit=5
```

### تجارب القيادة `/api/test-drives`

| الطريقة | المسار | من يقدر يستخدمه | الوظيفة |
|---|---|---|---|
| POST | `/` | مستخدم مسجّل | حجز تجربة قيادة |
| GET | `/my` | مستخدم مسجّل | عرض طلباتي |
| GET | `/` | أدمن | عرض كل الطلبات |
| PATCH | `/:id/status` | أدمن | الموافقة أو الإلغاء أو الإكمال |

### لوحة المدير `/api/admin`

| الطريقة | المسار | من يقدر يستخدمه | الوظيفة |
|---|---|---|---|
| GET | `/stats` | أدمن | إحصائيات (السيارات، المستخدمين، الطلبات) |
| GET | `/users` | أدمن | قائمة العملاء المسجلين |

## ملاحظات على التنفيذ

- أي حساب جديد بيتسجل بدور `user` دائماً، وما في طريقة يسجّل نفسه أدمن. الأدمن بيتعمل من ملف `seed.js`.
- كلمة المرور بتتشفر قبل الحفظ، وما بترجع في أي رد.
- ما بنقدر نحجز تجربة قيادة لسيارة مباعة، ولا بتاريخ قديم.
- المستخدم ما يقدر يعمل طلبين مفتوحين لنفس السيارة.
- الطلب بيصير `Completed` بس إذا كان `Approved` قبلها.
- لما بتنحذف سيارة، بتنحذف معها طلبات تجربة القيادة الخاصة فيها.

## هيكلية المشروع

```
car-store-api/
├── src/
│   ├── config/db.js
│   ├── models/          User, Car, TestDrive
│   ├── controllers/     auth, car, testDrive, admin
│   ├── routes/          auth, car, testDrive, admin
│   ├── middlewares/     auth.middleware, errorHandler
│   ├── utils/asyncHandler.js
│   └── app.js
├── seed.js
├── .env.example
├── .gitignore
├── package.json
└── README.md
```
