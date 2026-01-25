// js/script.js

// ========== MOBILE NAVIGATION ==========
function initMobileNavigation() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const mobileClose = document.querySelector('.mobile-menu-close');
    const mobileOverlay = document.querySelector('.mobile-menu-overlay');
    const mobileDrawer = document.querySelector('.mobile-nav-drawer');
    
    if (!mobileToggle || !mobileDrawer) {
        console.warn('Mobile navigation elements not found');
        return;
    }
    
    // Open mobile menu
    function openMobileMenu() {
        console.log('Opening mobile menu');
        mobileOverlay.classList.add('active');
        mobileDrawer.classList.add('active');
        document.body.style.overflow = 'hidden';
        mobileToggle.setAttribute('aria-expanded', 'true');
        mobileDrawer.setAttribute('aria-hidden', 'false');
    }
    
    // Close mobile menu
    function closeMobileMenu() {
        console.log('Closing mobile menu');
        mobileOverlay.classList.remove('active');
        mobileDrawer.classList.remove('active');
        document.body.style.overflow = '';
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
    }
    
    // Event listeners
    mobileToggle.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Hamburger clicked');
        openMobileMenu();
    });
    
    if (mobileClose) {
        mobileClose.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Close button clicked');
            closeMobileMenu();
        });
    }
    
    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', function(e) {
            console.log('Overlay clicked');
            closeMobileMenu();
        });
    }
    
    // Close menu when clicking a link
    const mobileLinks = mobileDrawer.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            console.log('Menu link clicked');
            closeMobileMenu();
        });
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileDrawer.classList.contains('active')) {
            console.log('Escape key pressed');
            closeMobileMenu();
        }
    });
    
    // Initialize aria attributes
    mobileToggle.setAttribute('aria-expanded', 'false');
    mobileToggle.setAttribute('aria-controls', 'mobile-nav-drawer');
    mobileDrawer.setAttribute('id', 'mobile-nav-drawer');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    
    console.log('Mobile navigation initialized successfully');
}

// ========== SCROLL TO TOP BUTTON ==========
function initScrollToTop() {
    // Create the button element
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollBtn.setAttribute('aria-label', 'العودة إلى الأعلى');
    scrollBtn.setAttribute('title', 'العودة إلى الأعلى');
    scrollBtn.setAttribute('type', 'button');
    
    // Add button to body
    document.body.appendChild(scrollBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });
    
    // Smooth scroll to top when clicked
    scrollBtn.addEventListener('click', function(e) {
        e.preventDefault();
        console.log('Scroll to top clicked');
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    console.log('Scroll to top button initialized');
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
    
    // Initialize scroll to top button
    initScrollToTop();
    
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
