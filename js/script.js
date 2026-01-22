// js/script.js

// دالة محاكاة إرسال النموذج (لصفحة التواصل)
function submitForm() {
    const formMessage = document.getElementById('formMessage');
    if (formMessage) {
        formMessage.style.display = 'block';
        document.getElementById('contactForm').reset();
        setTimeout(() => {
            formMessage.style.display = 'none';
        }, 5000);
    }
    return false; // منع إعادة تحميل الصفحة
}

// دالة للتحميل الأولي
document.addEventListener('DOMContentLoaded', function() {
    console.log('تم تحميل الأرشيف الجزائري بنجاح');
    
    // تفعيل إرسال النموذج إذا كان موجوداً
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitForm();
        });
    }
    
    // إضافة تأثيرات للبطاقات
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
    
    // تحديث سنة حقوق النشر تلقائياً
    const copyrightElements = document.querySelectorAll('.copyright');
    const currentYear = new Date().getFullYear();
    copyrightElements.forEach(el => {
        el.innerHTML = el.innerHTML.replace(/2023/g, currentYear);
    });
});