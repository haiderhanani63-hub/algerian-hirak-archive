# 🚀 دليل سريع: كيفية رفع المحتوى

## 📋 طريقتان للرفع

### ✅ الطريقة 1: لوحة الإدارة (الأسهل) 🖱️

**1. افتح لوحة الإدارة:**
```
http://localhost:3000/admin/          # المحلي
https://your-site.pages.dev/admin/    # الإنتاج
```

**2. اختر نوع المحتوى:**
- 📰 المقالات
- 🖼️ الصور
- 🎥 الفيديوهات
- 💬 الشهادات

**3. املأ النموذج:**
- الحقول ذات النجمة ⭐ مطلوبة
- باقي الحقول اختيارية

**4. اضغط "حفظ":**
- سيتم تنزيل ملف JSON تلقائياً
- انسخ المحتوى إلى الملف المناسب

**5. ارفع الملفات:**
```bash
# الصور
uploads/images/your-image.jpg

# الفيديوهات
uploads/videos/your-video.mp4

# المقالات
uploads/articles/article-001.html
```

---

### ✅ الطريقة 2: تعديل JSON مباشرة (الأسرع) ⚡

**للمطورين والمستخدمين التقنيين**

#### إضافة مقال:
```bash
# 1. افتح الملف
nano data/articles.json

# 2. أضف هذا الكود
{
  "id": "article-NEW",
  "title": "عنوان مقالك",
  "author": {
    "name": "اسمك",
    "title": "صفتك"
  },
  "summary": "ملخص المقال",
  "date": "2024-01-25",
  "dateArabic": "يناير 2024",
  "content": "uploads/articles/article-NEW.html",
  "tags": ["كلمة1", "كلمة2"],
  "featured": true
}

# 3. احفظ واخرج
Ctrl+X, Y, Enter
```

#### إضافة صورة:
```bash
# 1. افتح الملف
nano data/media.json

# 2. في قسم "images"، أضف:
{
  "id": "img-NEW",
  "title": "عنوان الصورة",
  "description": "وصف الصورة",
  "date": "2024-01-25",
  "location": "المدينة",
  "file": "uploads/images/img-NEW.jpg",
  "tags": ["كلمة1"],
  "featured": true
}
```

#### إضافة فيديو:
```bash
# في data/media.json، قسم "videos":
{
  "id": "vid-NEW",
  "title": "عنوان الفيديو",
  "description": "وصف الفيديو",
  "date": "2024-01-25",
  "location": "المدينة",
  "duration": "05:30",
  "file": "uploads/videos/vid-NEW.mp4",
  "tags": ["كلمة1"],
  "featured": true
}
```

#### إضافة شهادة:
```bash
# 1. افتح الملف
nano data/testimonials.json

# 2. أضف:
{
  "id": "testimony-NEW",
  "name": "محمد (اسم مستعار)",
  "age": 28,
  "occupation": "مهندس",
  "location": "المدينة",
  "date": "2024-01-25",
  "testimony": "نص الشهادة...",
  "verified": true,
  "privacyProtected": true,
  "tags": ["كلمة1"],
  "featured": true
}
```

---

## 📂 هيكل المجلدات

```
webapp/
├── admin/
│   └── index.html          ← لوحة الإدارة
├── data/
│   ├── articles.json       ← بيانات المقالات
│   ├── media.json          ← بيانات الصور/الفيديو
│   └── testimonials.json   ← بيانات الشهادات
└── uploads/
    ├── articles/           ← ملفات المقالات
    ├── images/             ← ملفات الصور
    │   └── thumbnails/     ← صور مصغرة
    ├── videos/             ← ملفات الفيديو
    │   └── thumbnails/     ← صور مصغرة
    └── testimonials/       ← (اختياري)
```

---

## 🎯 مثال عملي: إضافة مقال كامل

### الخطوة 1: أنشئ ملف المقال
```bash
nano uploads/articles/article-005.html
```

```html
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>عنوان مقالي</title>
</head>
<body>
    <article>
        <h1>عنوان المقال</h1>
        <p>محتوى المقال هنا...</p>
        <h2>عنوان فرعي</h2>
        <p>المزيد من المحتوى...</p>
    </article>
</body>
</html>
```

### الخطوة 2: أضف بيانات المقال إلى JSON
```bash
nano data/articles.json
```

أضف هذا في النهاية (قبل `]`):
```json
  ,
  {
    "id": "article-005",
    "title": "عنوان مقالي",
    "author": {
      "name": "د. أحمد محمد",
      "title": "باحث سياسي"
    },
    "summary": "ملخص قصير للمقال",
    "date": "2024-01-25",
    "dateArabic": "يناير 2024",
    "content": "uploads/articles/article-005.html",
    "tags": ["تحليل", "سياسة"],
    "featured": true
  }
```

### الخطوة 3: احفظ وأعد تحميل الموقع
```bash
# احفظ الملف
Ctrl+X, Y, Enter

# أعد تشغيل الخادم (إن لزم الأمر)
pm2 restart webapp
```

### الخطوة 4: تحقق من النتيجة
افتح: `http://localhost:3000/pages/articles.html`

---

## 🖼️ مثال عملي: إضافة صورة

### الخطوة 1: ارفع الصورة
```bash
# انسخ صورتك إلى المجلد
cp ~/my-image.jpg uploads/images/img-004.jpg

# أنشئ صورة مصغرة (اختياري)
# استخدم أداة مثل ImageMagick
convert uploads/images/img-004.jpg -resize 400x300^ uploads/images/thumbnails/img-004-thumb.jpg
```

### الخطوة 2: أضف بيانات الصورة
```bash
nano data/media.json
```

في قسم `"images": [...]`, أضف:
```json
    ,
    {
      "id": "img-004",
      "title": "مسيرة يناير 2024",
      "description": "صورة من مسيرة السلام",
      "date": "2024-01-15",
      "location": "الجزائر العاصمة",
      "photographer": "أحمد علي",
      "file": "uploads/images/img-004.jpg",
      "thumbnail": "uploads/images/thumbnails/img-004-thumb.jpg",
      "tags": ["مسيرة", "2024"],
      "featured": true,
      "privacyBlurred": true
    }
```

---

## 📝 قواعد مهمة

### ✅ افعل:
- ✔️ استخدم أسماء ملفات بالإنجليزية (img-001.jpg)
- ✔️ احفظ بترميز UTF-8
- ✔️ تحقق من صحة JSON قبل الحفظ
- ✔️ اطمس الوجوه في الصور/الفيديو
- ✔️ استخدم أسماء مستعارة للشهادات

### ❌ لا تفعل:
- ✖️ لا تستخدم أسماء ملفات بالعربية
- ✖️ لا تنسَ الفاصلة `,` بين العناصر في JSON
- ✖️ لا تنشر محتوى مسيء أو تحريضي
- ✖️ لا تنتهك الخصوصية
- ✖️ لا تنشر معلومات كاذبة

---

## 🔍 التحقق من JSON

```bash
# تحقق من صحة JSON
cat data/articles.json | jq .

# إذا ظهر خطأ، استخدم أداة online:
# https://jsonlint.com/
```

---

## ⚡ أوامر سريعة

```bash
# إضافة مقال جديد
echo '{...}' >> data/articles.json

# إضافة صورة
cp ~/image.jpg uploads/images/
nano data/media.json

# إضافة فيديو
cp ~/video.mp4 uploads/videos/
nano data/media.json

# إضافة شهادة
nano data/testimonials.json

# إعادة التشغيل
pm2 restart webapp

# فتح لوحة الإدارة
xdg-open http://localhost:3000/admin/
```

---

## 📞 هل تحتاج مساعدة؟

**وثائق كاملة:**
```
CONTENT_UPLOAD_GUIDE.md   ← دليل شامل (12 ألف كلمة)
```

**لوحة الإدارة:**
```
http://localhost:3000/admin/
```

**صفحة الاتصال:**
```
pages/contact.html
```

---

## 🎉 نصيحة أخيرة

**أسهل طريقة للمبتدئين:**
1. افتح `http://localhost:3000/admin/`
2. املأ النموذج
3. اضغط "حفظ"
4. انسخ JSON المُنزّل إلى الملف المناسب
5. ارفع الملفات إلى `uploads/`
6. انتهى! ✨

---

*تاريخ الإنشاء: 2026-01-25*  
*الإصدار: 1.0*
