// js/script.js

// ========== MOBILE NAVIGATION ==========
function initMobileNavigation() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const mobileClose = document.querySelector('.mobile-menu-close');
    const mobileOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileDrawer = document.querySelector('.mobile-nav-drawer');
    
    if (!mobileToggle || !mobileDrawer) return;
    
    // Open mobile menu
    function openMobileMenu() {
        mobileOverlay.classList.add('active');
        mobileDrawer.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Close mobile menu
    function closeMobileMenu() {
        mobileOverlay.classList.remove('active');
        mobileDrawer.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Event listeners
    mobileToggle.addEventListener('click', openMobileMenu);
    
    if (mobileClose) {
        mobileClose.addEventListener('click', closeMobileMenu);
    }
    
    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMobileMenu);
    }
    
    // Close menu when clicking a link
    const mobileLinks = mobileDrawer.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileDrawer.classList.contains('active')) {
            closeMobileMenu();
        }
    });
}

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
    
    // Initialize mobile navigation
    initMobileNavigation();
    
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
    const copyrightElements = document.querySelectorAll('#currentYear');
    const currentYear = new Date().getFullYear();
    copyrightElements.forEach(el => {
        el.textContent = currentYear;
    });
});
