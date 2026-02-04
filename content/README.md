# Content Management Directory
# دليل إدارة المحتوى

**Last Updated:** 2026-02-04
**آخر تحديث:** 4 فبراير 2026

---

## 📁 Directory Structure | الهيكل التنظيمي

```
content/
├── articles/           # المقالات والتحليلات
│   ├── drafts/        # مسودات
│   ├── published/     # منشورة
│   └── archive/       # أرشيف
├── research/          # الأبحاث الأكاديمية
│   ├── papers/        # أوراق بحثية
│   ├── reports/       # تقارير
│   └── analysis/      # تحليلات
├── testimonials/      # الشهادات الميدانية
│   ├── text/          # نصية
│   ├── audio/         # صوتية
│   └── video/         # مرئية
├── videos/            # الوسائط المرئية
│   ├── events/        # أحداث
│   ├── interviews/    # مقابلات
│   └── documentation/ # توثيق
├── images/            # الصور
│   ├── photos/        # صور فوتوغرافية
│   ├── graphics/      # رسومات
│   └── infographics/  # إنفوغرافيك
└── documents/         # الوثائق
    ├── official/      # رسمية
    ├── legal/         # قانونية
    └── media/         # إعلامية
```

---

## 📋 Naming Conventions | اصطلاحات التسمية

### Articles | المقالات
**Format:** `YYYY-MM-DD-title-slug.md`
**Example:** `2019-02-22-first-friday-protest.md`

### Research Papers | الأبحاث
**Format:** `YYYY-author-title-slug.pdf`
**Example:** `2021-benali-sociology-of-hirak.pdf`

### Testimonials | الشهادات
**Format:** `YYYY-MM-DD-location-witness-name.txt`
**Example:** `2019-03-15-algiers-anonymous-student.txt`

### Videos | الفيديوهات
**Format:** `YYYY-MM-DD-event-location.mp4`
**Example:** `2019-02-22-protest-algiers-grande-poste.mp4`

### Images | الصور
**Format:** `YYYY-MM-DD-location-description.jpg`
**Example:** `2019-02-22-algiers-grande-poste-crowd.jpg`

### Documents | الوثائق
**Format:** `YYYY-MM-DD-document-type-title.pdf`
**Example:** `2019-04-02-press-release-opposition-parties.pdf`

---

## 🏷️ Metadata Standards | معايير البيانات الوصفية

Every content item MUST include metadata in YAML frontmatter:

```yaml
---
# Basic Information | المعلومات الأساسية
title: "Title in Arabic | العنوان بالعربية"
title_en: "Title in English"
date: YYYY-MM-DD
author: "Author Name | اسم المؤلف"
author_en: "Author Name in English"
category: "articles|research|testimonials|videos|images|documents"
subcategory: "Specific subcategory"

# Copyright & Licensing | حقوق النشر والترخيص
copyright_status: "original|user_content|fair_use|cc_licensed|public_domain|news_source|social_media"
license: "CC-BY-NC-SA-4.0|Public Domain|Fair Use"
source: "Original URL or source if applicable"
attribution: "Required attribution text"

# Content Classification | تصنيف المحتوى
tags: ["tag1", "tag2", "tag3"]
location: "City, Region"
event_date: YYYY-MM-DD (if applicable)
privacy_level: "public|anonymized|sensitive"

# Quality & Verification | الجودة والتحقق
verified: true|false
verification_method: "eyewitness|cross-reference|official_source"
quality_score: 1-5
language: "ar|en|ar_en"

# SEO & Discovery | تحسين محركات البحث
description: "Brief description in Arabic"
description_en: "Brief description in English"
keywords: ["keyword1", "keyword2", "keyword3"]
featured: true|false
---
```

---

## 📊 Content Index Files | ملفات فهرسة المحتوى

Each directory contains an `index.json` file for programmatic access:

```json
{
  "category": "articles",
  "last_updated": "2026-02-04",
  "total_items": 0,
  "items": []
}
```

---

## ✅ Quality Control Checklist | قائمة مراجعة الجودة

Before uploading content, ensure:

- [ ] **Metadata Complete** | البيانات الوصفية كاملة
- [ ] **Copyright Status Documented** | حالة حقوق النشر موثقة
- [ ] **Attribution Included** | الإسناد مضمّن
- [ ] **Privacy Protected** | الخصوصية محمية (faces blurred, names anonymized if needed)
- [ ] **Quality Verified** | الجودة محققة (readable, accurate, authentic)
- [ ] **Properly Named** | مسمى بشكل صحيح (follows naming convention)
- [ ] **Appropriate Category** | الفئة مناسبة
- [ ] **Tags Added** | الوسوم مضافة
- [ ] **Language Specified** | اللغة محددة
- [ ] **Source Cited** | المصدر مذكور

---

## 🔒 Privacy & Ethics Guidelines | إرشادات الخصوصية والأخلاقيات

### Before uploading any content:

1. **Anonymization** | إخفاء الهوية
   - Blur faces if identifiable
   - Remove or redact personal information (phone numbers, addresses, IDs)
   - Use pseudonyms for witnesses unless explicit consent given

2. **Sensitivity Assessment** | تقييم الحساسية
   - **Low:** General protest photos, public statements
   - **Medium:** Testimonials with partial identification
   - **High:** Content that could endanger individuals

3. **Consent Documentation** | توثيق الموافقة
   - Written consent for testimonials
   - Verbal consent recorded for interviews
   - Implied consent for public events (with anonymization)

4. **Ethical Review** | المراجعة الأخلاقية
   - Does this serve the public interest?
   - Could this harm anyone?
   - Is attribution accurate and fair?
   - Does this respect cultural and religious sensitivities?

---

## 📞 Content Submission Contacts | جهات الاتصال لتقديم المحتوى

- **General:** content@hirak-archive.org
- **Copyright:** copyright@hirak-archive.org
- **Ethics:** ethics@hirak-archive.org
- **Technical:** tech@hirak-archive.org

---

## 📚 Additional Documentation | توثيق إضافي

For detailed information, see:
- `COPYRIGHT_LICENSING_FRAMEWORK.md` - Copyright and licensing guidelines
- `CONTENT_MANAGEMENT_STRATEGY.md` - Content strategy overview
- `pages/copyright-policy.html` - Public copyright policy
- `pages/contributor-agreement.html` - Contributor license agreement

---

**Status:** Directory structure created and ready for content upload
**الحالة:** تم إنشاء الهيكل التنظيمي وجاهز لرفع المحتوى

بارك الله فيك
