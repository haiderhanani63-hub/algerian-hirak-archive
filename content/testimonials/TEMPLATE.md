---
# ============================================
# TESTIMONY METADATA TEMPLATE | قالب بيانات الشهادة الميدانية
# ============================================
# Copy this template for each new testimony
# انسخ هذا القالب لكل شهادة جديدة

# BASIC INFORMATION | المعلومات الأساسية
# ============================================
title: "شهادة: [وصف مختصر]"
title_en: "Testimony: [brief description]"
date: 2019-02-22  # Date testimony was given/recorded | تاريخ تقديم/تسجيل الشهادة
testimony_date: 2019-02-22  # Date of events described | تاريخ الأحداث الموصوفة
collection_date: 2026-02-04  # Date collected by archive | تاريخ جمع الأرشيف لها

# WITNESS INFORMATION | معلومات الشاهد
# ============================================
# IMPORTANT: Protect witness identity by default
# مهم: احمِ هوية الشاهد افتراضياً

witness_name: "شاهد مجهول"  # Use pseudonym | استخدم اسماً مستعاراً
witness_name_en: "Anonymous Witness"
witness_id: "W-2019-001"  # Internal ID for tracking | معرف داخلي للتتبع
pseudonym: "أحمد"  # Public-facing pseudonym | الاسم المستعار المواجه للجمهور
pseudonym_en: "Ahmed"

# Witness demographics (optional, anonymized) | ديموغرافيا الشاهد (اختياري، مجهول الهوية)
age_range: "25-35"  # Age range, not exact | نطاق العمر، وليس الدقيق
gender: "male"  # male|female|other|prefer_not_to_say
occupation_category: "student"  # student|professional|worker|unemployed|retired
education_level: "university"  # primary|secondary|university|postgraduate
location: "الجزائر العاصمة"  # City/region, not exact address | المدينة/المنطقة، وليس العنوان الدقيق
location_en: "Algiers"

# CONSENT & PERMISSIONS | الموافقة والأذونات
# ============================================
consent_given: true  # Has witness given informed consent? | هل أعطى الشاهد موافقة مستنيرة؟
consent_type: "written"  # written|verbal|implied
consent_date: 2026-02-04
consent_form_id: "CF-2019-001"  # Reference to physical consent form | إشارة إلى نموذج الموافقة الورقي
consent_scope: "archive_publication"  # archive_only|archive_publication|full_public
recording_permission: true  # Permission to record | إذن التسجيل
publication_permission: true  # Permission to publish | إذن النشر
name_disclosure: false  # Permission to use real name | إذن استخدام الاسم الحقيقي
photo_permission: false  # Permission to use photo | إذن استخدام الصورة
withdrawal_right: true  # Can witness withdraw testimony? | هل يمكن للشاهد سحب الشهادة؟
withdrawal_deadline: 2026-12-31  # Deadline for withdrawal | الموعد النهائي للسحب

# CATEGORY & CLASSIFICATION | الفئة والتصنيف
# ============================================
category: "testimonials"  # DO NOT CHANGE | لا تغيّر
subcategory: "text"  # text|audio|video
testimony_type: "eyewitness"  # eyewitness|participant|bystander|secondhand
event_type: "protest"  # protest|arrest|detention|violence|celebration|organization
perspective: "participant"  # participant|observer|organizer|victim|official

# COPYRIGHT & LICENSING | حقوق النشر والترخيص
# ============================================
copyright_status: "user_content"  # Testimony is user-generated content
license: "CC-BY-NC-SA-4.0"
rights_holder: "archive"  # Who holds rights: witness|archive|shared
attribution: "شهادة مقدمة إلى أرشيف الحراك الشعبي الجزائري"
attribution_en: "Testimony submitted to Algerian Popular Movement Archive"
contributor_agreement: true  # Has CLA been signed? | هل تم التوقيع على اتفاقية المساهم؟
cla_id: "CLA-2019-001"

# CONTENT CLASSIFICATION | تصنيف المحتوى
# ============================================
tags_ar: ["حراك", "شهادة", "22 فبراير"]
tags_en: ["Hirak", "testimony", "February 22"]
location_specific: "ساحة البريد الكبير، الجزائر العاصمة"
location_specific_en: "Grande Poste Square, Algiers"
coordinates: ""  # GPS coordinates if available (anonymized) | إحداثيات GPS إن وُجدت (مجهولة)
time_of_day: "afternoon"  # morning|afternoon|evening|night
weather: "sunny"  # Optional contextual detail | تفصيل سياقي اختياري
crowd_size: "thousands"  # Estimated | تقدير

# PRIVACY & SENSITIVITY | الخصوصية والحساسية
# ============================================
# CRITICAL: Assess privacy and sensitivity carefully
# حرج: قيّم الخصوصية والحساسية بحذر

privacy_level: "anonymized"  # public|anonymized|sensitive|restricted
anonymization_level: "full"  # none|partial|full
faces_blurred: true  # If video/photo included | إذا كان فيديو/صورة مُضمّنة
names_redacted: true  # Have names been removed? | هل تم حذف الأسماء؟
locations_obscured: false  # Are specific addresses hidden? | هل العناوين المحددة مخفية؟
identifying_details_removed: true  # Personal identifiers removed? | إزالة المعرفات الشخصية؟

sensitivity_level: "medium"  # low|medium|high|critical
sensitivity_reasons: ["police_involvement"]  # police_involvement|violence|arrest|political|personal
risk_assessment: "medium"  # low|medium|high - Risk to witness | خطر على الشاهد
mitigation_measures: ["full_anonymization", "location_obscured"]

contains_violence: false  # Graphic content warning | تحذير محتوى عنيف
contains_trauma: false  # Traumatic content | محتوى صادم
contains_minors: false  # Mentions of minors | ذكر قُصّر
trigger_warning: false  # General trigger warning | تحذير عام
content_warning_text: ""  # Specific warning text | نص تحذير محدد

# QUALITY & VERIFICATION | الجودة والتحقق
# ============================================
verified: true  # Is testimony verified? | هل الشهادة محققة؟
verification_method: "cross_reference"  # cross_reference|corroboration|documentation|expert
verification_notes: "تم التحقق من خلال شهادات أخرى ووسائل إعلام"
corroborating_sources: 2  # Number of corroborating sources | عدد المصادر المعززة
corroboration_quality: "high"  # low|medium|high
consistency_score: 4  # 1-5 (internal consistency) | الاتساق الداخلي
credibility_score: 4  # 1-5 (witness credibility) | مصداقية الشاهد
detail_level: "high"  # low|medium|high
emotional_state: "calm"  # calm|emotional|distressed|neutral
interviewer_name: "مجمّع مجهول"
interviewer_notes: ""

# COLLECTION METHOD | طريقة الجمع
# ============================================
collection_method: "interview"  # interview|written|phone|email|social_media
interview_type: "structured"  # structured|semi_structured|unstructured
interview_duration: "30"  # Minutes | دقائق
interview_language: "ar"  # ar|en|fr|other
recording_type: "text"  # text|audio|video
recording_quality: "high"  # low|medium|high
transcription_status: "complete"  # none|partial|complete
transcribed_by: "archive_staff"
transcription_date: 2026-02-04
translation_needed: false

# CONTENT DETAILS | تفاصيل المحتوى
# ============================================
summary_ar: "ملخص قصير للشهادة (100-150 كلمة)"
summary_en: "Brief testimony summary (100-150 words)"
key_events: ["arrived_at_square", "joined_march", "chanted_slogans"]
key_themes: ["peaceful_protest", "national_unity", "democracy"]
emotions: ["hope", "solidarity", "determination"]
notable_quotes: []  # List of notable quotes | قائمة اقتباسات بارزة

# HISTORICAL CONTEXT | السياق التاريخي
# ============================================
historical_period: "الحراك الشعبي 2019-2020"
historical_period_en: "Popular Movement 2019-2020"
event_context: "الجمعة الأولى من الحراك"
event_context_en: "First Friday of Hirak"
political_context: "استقالة بوتفليقة"
political_context_en: "Bouteflika resignation"
social_context: "حراك سلمي شعبي"
social_context_en: "Peaceful popular movement"

# SEO & DISCOVERY | تحسين محركات البحث
# ============================================
description_ar: "شهادة ميدانية من [حدث] في [مكان] - [تاريخ]"
description_en: "Eyewitness testimony from [event] in [location] - [date]"
keywords_ar: ["شهادة", "حراك", "الجزائر"]
keywords_en: ["testimony", "Hirak", "Algeria"]
featured: false
featured_image: ""
featured_image_alt_ar: ""
featured_image_alt_en: ""

# LANGUAGE | اللغة
# ============================================
language: "ar"  # ar|en|fr|ar_en
dialect: "algerian_arabic"  # algerian_arabic|standard_arabic|french|amazigh
translation_available: false
translated_by: ""
translation_date: ""

# RELATED CONTENT | المحتوى ذي الصلة
# ============================================
related_testimonials: []  # Other testimonies from same event | شهادات أخرى من نفس الحدث
related_articles: []
related_videos: []
related_images: []
corroborating_testimonials: []  # Testimonies that corroborate this one | شهادات تعزز هذه

# MULTIMEDIA ATTACHMENTS | المرفقات الوسائطية
# ============================================
has_audio: false  # Is there an audio recording? | هل يوجد تسجيل صوتي؟
audio_file: ""  # Path to audio file | مسار الملف الصوتي
audio_duration: ""  # Duration in minutes | المدة بالدقائق
has_video: false  # Is there a video recording? | هل يوجد تسجيل مرئي؟
video_file: ""  # Path to video file | مسار الملف المرئي
video_duration: ""
has_photos: false  # Are there photos? | هل توجد صور؟
photo_files: []  # List of photo file paths | قائمة مسارات ملفات الصور
has_documents: false  # Supporting documents? | وثائق داعمة؟
document_files: []

# TECHNICAL METADATA | البيانات الوصفية الفنية
# ============================================
file_format: "TXT"  # TXT|DOCX|PDF|MP3|MP4
file_size: ""
word_count: 0
created_at: 2026-02-04
updated_at: 2026-02-04
version: "1.0"
status: "published"  # draft|review|published|archived|withdrawn
archive_location: "testimonials/text/"  # Internal archive path | مسار الأرشيف الداخلي

# ENGAGEMENT METRICS | مقاييس التفاعل
# ============================================
views: 0
shares: 0
impact_score: 0  # Calculated impact score | نقاط التأثير المحسوبة

---

# شهادة من [الحدث] | Testimony from [Event]

## معلومات الشاهد (مجهولة الهوية) | Witness Information (Anonymized)

- **الاسم المستعار:** أحمد
- **العمر:** 25-35
- **المهنة:** طالب
- **الموقع:** الجزائر العاصمة

## الشهادة | Testimony

[نص الشهادة كاملاً]
[Full testimony text]

## الأسئلة والإجابات | Questions and Answers

**السؤال:** [سؤال]
**الجواب:** [جواب]

---

## ملاحظات المحقق | Interviewer Notes

[ملاحظات المحقق هنا]

---

## التحقق والتوثيق | Verification and Documentation

- **طريقة التحقق:** مرجع عابر
- **المصادر المعززة:** 2
- **مستوى المصداقية:** عالٍ

---

## حقوق النشر والخصوصية | Copyright and Privacy

هذه الشهادة مقدمة إلى أرشيف الحراك الشعبي الجزائري بموافقة الشاهد.
تم إخفاء هوية الشاهد حماية لخصوصيته.

This testimony was submitted to the Algerian Popular Movement Archive with witness consent.
Witness identity has been anonymized to protect privacy.

© 2024 أرشيف الحراك الشعبي الجزائري
Licensed under CC-BY-NC-SA 4.0
