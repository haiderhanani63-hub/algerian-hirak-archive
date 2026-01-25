// js/script.js

// ========== BILINGUAL SYSTEM ==========
const translations = {
    ar: {
        // Header & Navigation
        disclaimer: "منصة توثيقية مستقلة. لا تمثل أي قيادة سياسية ولا تتبنى أي خطاب تحريضي.",
        logo: "أرشيف",
        logoSpan: "الحراك الشعبي الجزائري",
        langButton: "EN",
        
        // Menu items
        menuHome: "الرئيسية",
        menuAbout: "ما هو الحراك؟",
        menuTimeline: "الأرشيف الزمني",
        menuArticles: "المقالات",
        menuTestimonials: "شهادات ميدانية",
        menuMedia: "الوسائط",
        menuAcademic: "القسم الأكاديمي",
        menuEthics: "الميثاق الأخلاقي",
        menuContact: "تواصل معنا",
        
        // Hero section
        heroTitle: "أرشيف",
        heroTitleSpan: "الحراك الشعبي الجزائري",
        heroTagline: "حفظ الذاكرة الجماعية للحراك السلمي (2019-2020)",
        heroQuote: "\"إِنَّ اللَّهَ لَا يُغَيِّرُ مَا بِقَوْمٍ حَتَّىٰ يُغَيِّرُوا مَا بِأَنفُسِهِمْ\"",
        heroQuoteRef: "سورة الرعد، الآية 11",
        
        // Buttons
        btnExplore: "استكشف الأرشيف",
        btnContribute: "ساهم في الأرشيف",
        
        // Footer
        footerPlatform: "منصة \"أرشيف الحراك الشعبي الجزائري\" - مبادرة توثيقية مستقلة",
        footerGoal: "هدفنا حفظ الذاكرة الجماعية للحراك السلمي (2019-2020) للأجيال القادمة",
        footerCopyright: "أرشيف الحراك الشعبي الجزائري. جميع الحقوق محفوظة.",
        footerLicense: "المحتوى متاح للاستخدام غير التجاري مع الإشارة إلى المصدر.",
        
        // ARIA labels
        ariaMenuToggle: "فتح القائمة",
        ariaMenuClose: "إغلاق القائمة",
        ariaScrollTop: "العودة إلى الأعلى",
        ariaLangSwitch: "تبديل اللغة / Switch Language"
    },
    en: {
        // Header & Navigation
        disclaimer: "Independent documentation platform. Does not represent any political leadership or promote any divisive discourse.",
        logo: "Archive of",
        logoSpan: "Algerian Hirak",
        langButton: "عربي",
        
        // Menu items
        menuHome: "Home",
        menuAbout: "About Hirak",
        menuTimeline: "Timeline Archive",
        menuArticles: "Articles",
        menuTestimonials: "Field Testimonies",
        menuMedia: "Media",
        menuAcademic: "Academic Section",
        menuEthics: "Ethical Charter",
        menuContact: "Contact Us",
        
        // Hero section
        heroTitle: "Archive of",
        heroTitleSpan: "Algerian Hirak",
        heroTagline: "Preserving collective memory for future generations",
        heroQuote: "\"Indeed, Allah commands justice and good conduct\"",
        heroDescription: "An independent documentation platform dedicated to preserving the history of the peaceful popular movement<br>that Algeria witnessed from February 2019 to March 2020, with objectivity and neutrality, away from political exploitation",
        
        // Buttons
        btnExplore: "Explore Archive",
        btnContribute: "Contribute to Archive",
        btnTimeline: "Browse Timeline Archive",
        btnSections: "Explore Sections",
        
        // Footer
        footerPlatform: "\"Algerian Hirak Archive\" Platform - An independent documentation initiative",
        footerGoal: "Our goal is to preserve the collective memory of the peaceful Hirak (2019-2020) for future generations",
        footerCopyright: "Algerian Hirak Archive. All rights reserved.",
        footerLicense: "Content available for non-commercial use with attribution.",
        
        // ARIA labels
        ariaMenuToggle: "Open menu",
        ariaMenuClose: "Close menu",
        ariaScrollTop: "Scroll to top",
        ariaLangSwitch: "Switch Language / تبديل اللغة"
    }
};

function initLanguageSwitcher() {
    const switcher = document.getElementById('languageSwitcher');
    if (!switcher) return;
    
    // Get saved language or default to Arabic
    let currentLang = localStorage.getItem('siteLanguage') || 'ar';
    
    // Apply language on page load
    applyLanguage(currentLang);
    
    // Switch language on button click
    switcher.addEventListener('click', function() {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        localStorage.setItem('siteLanguage', currentLang);
        applyLanguage(currentLang);
        console.log(`Language switched to: ${currentLang}`);
    });
}

function applyLanguage(lang) {
    const html = document.documentElement;
    const trans = translations[lang];
    
    // Update HTML attributes
    html.setAttribute('lang', lang);
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    
    // Update body class for styling
    document.body.className = `lang-${lang}`;
    
    // Update language switcher button
    const langButton = document.getElementById('languageSwitcher');
    if (langButton) {
        const langText = langButton.querySelector('.lang-text');
        if (langText) langText.textContent = trans.langButton;
        langButton.setAttribute('title', trans.langButton === 'EN' ? 'English' : 'العربية');
    }
    
    // Update disclaimer
    const disclaimer = document.querySelector('.disclaimer');
    if (disclaimer) {
        disclaimer.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${trans.disclaimer}`;
    }
    
    // Update logo
    const logo = document.querySelector('.logo');
    if (logo) {
        const span = logo.querySelector('span');
        if (span) {
            logo.childNodes[0].textContent = trans.logo + ' ';
            span.textContent = trans.logoSpan;
        }
    }
    
    // Update navigation menu (desktop)
    updateNavigationLinks('header nav', trans);
    
    // Update navigation menu (mobile)
    updateNavigationLinks('.mobile-nav-drawer nav', trans);
    
    // Update hero section
    updateHeroSection(trans);
    
    // Update buttons
    updateButtons(trans);
    
    // Update footer
    updateFooter(trans);
    
    // Update ARIA labels
    updateAriaLabels(trans);
    
    console.log(`Language applied: ${lang}`);
}

function updateNavigationLinks(selector, trans) {
    const nav = document.querySelector(selector);
    if (!nav) return;
    
    const links = nav.querySelectorAll('a');
    links.forEach((link, index) => {
        const icon = link.querySelector('i');
        const iconClass = icon ? icon.className : '';
        
        // Map links to translations
        const linkMap = {
            'index.html': `<i class="${iconClass}"></i> ${trans.menuHome}`,
            'about.html': `<i class="${iconClass}"></i> ${trans.menuAbout}`,
            'timeline.html': `<i class="${iconClass}"></i> ${trans.menuTimeline}`,
            'articles.html': `<i class="${iconClass}"></i> ${trans.menuArticles}`,
            'testimonials.html': `<i class="${iconClass}"></i> ${trans.menuTestimonials}`,
            'media.html': `<i class="${iconClass}"></i> ${trans.menuMedia}`,
            'academic.html': `<i class="${iconClass}"></i> ${trans.menuAcademic}`,
            'ethics.html': `<i class="${iconClass}"></i> ${trans.menuEthics}`,
            'contact.html': `<i class="${iconClass}"></i> ${trans.menuContact}`
        };
        
        const href = link.getAttribute('href');
        const filename = href.split('/').pop();
        
        if (linkMap[filename]) {
            link.innerHTML = linkMap[filename];
        }
    });
}

function updateHeroSection(trans) {
    // Hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const span = heroTitle.querySelector('span');
        if (span) {
            // Clear text nodes and update
            heroTitle.childNodes.forEach(node => {
                if (node.nodeType === 3) node.textContent = trans.heroTitle + '\n                    ';
            });
            span.textContent = trans.heroTitleSpan;
        }
    }
    
    // Hero subtitle (was heroTagline)
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) heroSubtitle.textContent = trans.heroTagline;
    
    // Hero quote (direct text, no <q> tag)
    const heroQuote = document.querySelector('.hero-quote');
    if (heroQuote) heroQuote.textContent = trans.heroQuote;
    
    // Hero description
    const heroDescription = document.querySelector('.hero-description');
    if (heroDescription && trans.heroDescription) {
        heroDescription.innerHTML = trans.heroDescription;
    }
}

function updateButtons(trans) {
    // Update hero CTA buttons
    const heroCta = document.querySelector('.hero-cta');
    if (heroCta) {
        const buttons = heroCta.querySelectorAll('.btn');
        if (buttons.length >= 2) {
            buttons[0].innerHTML = `<i class="fas fa-calendar-alt"></i> ${trans.btnTimeline || trans.btnExplore}`;
            buttons[1].innerHTML = `<i class="fas fa-th-large"></i> ${trans.btnSections || trans.btnContribute}`;
        }
    }
}

function updateFooter(trans) {
    const footerPs = document.querySelectorAll('footer p');
    if (footerPs.length >= 2) {
        footerPs[0].textContent = trans.footerPlatform;
        footerPs[1].textContent = trans.footerGoal;
    }
    
    const copyright = document.querySelector('.copyright');
    if (copyright) {
        const year = new Date().getFullYear();
        copyright.innerHTML = `© <span id="currentYear">${year}</span> ${trans.footerCopyright}<br>${trans.footerLicense}`;
    }
}

function updateAriaLabels(trans) {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    if (mobileToggle) mobileToggle.setAttribute('aria-label', trans.ariaMenuToggle);
    
    const mobileClose = document.querySelector('.mobile-menu-close');
    if (mobileClose) mobileClose.setAttribute('aria-label', trans.ariaMenuClose);
    
    const scrollBtn = document.querySelector('.scroll-to-top');
    if (scrollBtn) {
        scrollBtn.setAttribute('aria-label', trans.ariaScrollTop);
        scrollBtn.setAttribute('title', trans.ariaScrollTop);
    }
    
    const langSwitcher = document.getElementById('languageSwitcher');
    if (langSwitcher) langSwitcher.setAttribute('aria-label', trans.ariaLangSwitch);
}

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
    
    // Initialize language switcher FIRST
    initLanguageSwitcher();
    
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
