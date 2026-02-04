# QUICK REFERENCE: Content Upload Ready
# مرجع سريع: جاهز لرفع المحتوى

**Algerian Popular Movement Archive | أرشيف الحراك الشعبي الجزائري**

---

## ✅ PHASE 1 COMPLETE | المرحلة الأولى مكتملة

**Status:** Production-ready | جاهز للإنتاج
**Date:** 2026-02-04

---

## 📁 Where to Put Content | أين تضع المحتوى

```
content/
├── articles/published/     → Your articles here
├── research/papers/        → Your research papers here
├── testimonials/text/      → Your testimonies here
├── videos/events/          → Your videos here
├── images/photos/          → Your photos here
└── documents/official/     → Your documents here
```

---

## 📝 How to Create Content | كيف تنشئ محتوى

### Step 1: Copy Template | انسخ القالب
```bash
# For articles:
cp content/articles/TEMPLATE.md content/articles/published/YYYY-MM-DD-title.md

# For research:
cp content/research/TEMPLATE.md content/research/papers/YYYY-author-title.pdf

# For testimonials:
cp content/testimonials/TEMPLATE.md content/testimonials/text/YYYY-MM-DD-location-id.txt
```

### Step 2: Fill in Metadata | املأ البيانات الوصفية
Open the file and fill in the YAML frontmatter at the top:
- Title (Arabic & English)
- Date
- Author
- Copyright status
- Tags
- Privacy level
- etc.

### Step 3: Add Content | أضف المحتوى
Write your content below the `---` line.

### Step 4: Review Checklist | راجع القائمة
- [ ] All required metadata filled
- [ ] Faces blurred (if applicable)
- [ ] Privacy protected
- [ ] Copyright status clear
- [ ] Tags added

---

## 🔒 Privacy Quick Guide | دليل الخصوصية السريع

**ALWAYS:**
- ✅ Blur faces in photos/videos
- ✅ Use pseudonyms for witnesses
- ✅ Redact personal information
- ✅ Assess risk level

**NEVER:**
- ❌ Show identifiable faces without consent
- ❌ Include addresses or phone numbers
- ❌ Submit content that could harm someone

---

## 📄 Copyright Quick Guide | دليل حقوق النشر السريع

**Choose one:**
1. `original` - You created it
2. `user_content` - User submitted it (with consent)
3. `fair_use` - News excerpt, educational use
4. `cc_licensed` - Has Creative Commons license
5. `public_domain` - Government docs, old content
6. `news_source` - News article excerpt (cite source)
7. `social_media` - From social media (cite source)

**Default license:** CC-BY-NC-SA-4.0

---

## 📧 Need Help? | تحتاج مساعدة؟

- **General:** content@hirak-archive.org
- **Copyright:** copyright@hirak-archive.org
- **Ethics:** ethics@hirak-archive.org
- **Technical:** tech@hirak-archive.org

---

## 📚 Full Documentation | التوثيق الكامل

1. **CONTENT_SUBMISSION_GUIDE.md** - Complete submission guide
2. **content/README.md** - Directory structure guide
3. **content/[type]/TEMPLATE.md** - Metadata templates
4. **COPYRIGHT_LICENSING_FRAMEWORK.md** - Legal framework
5. **PHASE1_COMPLETE.md** - Full Phase 1 report

---

## 🚀 Next Steps | الخطوات التالية

**Ready to upload content?**
**جاهز لرفع المحتوى؟**

Choose your next phase:
1. **Phase 2:** Create sample content (I'll guide you)
2. **Phase 3:** Build helper scripts (automate validation)
3. **Phase 4:** Start real upload (hands-on guidance)
4. **Review:** Customize templates first

---

© 2024 أرشيف الحراك الشعبي الجزائري
