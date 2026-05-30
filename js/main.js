/**
 * Lens Optik - Ana JavaScript Dosyası
 * Mobil menü, form validasyonu ve diğer interaktif özellikler
 */

// ============================================
// DOM Yüklendiğinde Çalışacak Fonksiyonlar
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initSmoothScroll();
    initFormValidation();
    initScrollAnimations();
    initScrollToTop();
    initPhoneSearch();
});

// ============================================
// Mobil Menü İşlevselliği
// ============================================
function initMobileMenu() {
    const menuButton = document.querySelector('.mobile-menu-button');
    const mobileMenu = document.querySelector('.mobile-menu');
    const menuLinks = document.querySelectorAll('.mobile-menu a');

    if (menuButton && mobileMenu) {
        menuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            
            // Hamburger ikonunu X'e çevir
            const icon = menuButton.querySelector('svg');
            if (mobileMenu.classList.contains('active')) {
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>';
            } else {
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>';
            }
        });

        // Menü linklerine tıklandığında menüyü kapat
        menuLinks.forEach(link => {
            link.addEventListener('click', function() {
                mobileMenu.classList.remove('active');
                const icon = menuButton.querySelector('svg');
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>';
            });
        });

        // Dışarı tıklandığında menüyü kapat
        document.addEventListener('click', function(event) {
            if (!menuButton.contains(event.target) && !mobileMenu.contains(event.target)) {
                mobileMenu.classList.remove('active');
                const icon = menuButton.querySelector('svg');
                icon.innerHTML = '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7"></path>';
            }
        });
    }
}

// ============================================
// Smooth Scroll İşlevselliği
// ============================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Sadece # ile başlayan linkler için
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

// ============================================
// Form Validasyonu
// ============================================
function initFormValidation() {
    const form = document.querySelector('#contact-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Basit validasyon
            if (!name || name.length < 3) {
                showFormError('Lütfen geçerli bir ad soyad giriniz.');
                return;
            }
            
            if (!phone || !isValidPhone(phone)) {
                showFormError('Lütfen geçerli bir telefon numarası giriniz.');
                return;
            }
            
            if (!message || message.length < 10) {
                showFormError('Lütfen en az 10 karakterlik bir mesaj yazınız.');
                return;
            }
            
            // WhatsApp mesajı oluştur ve gönder
            sendWhatsAppMessage(name, phone, message);
            showFormSuccess('WhatsApp üzerinden mesaj gönderiliyor...');
            form.reset();
        });
    }
}

// Telefon numarası validasyonu
function isValidPhone(phone) {
    // Türkiye telefon formatı: 5xx xxx xx xx veya 05xx xxx xx xx
    const phoneRegex = /^(\+90|0)?[5][0-9]{2}\s?[0-9]{3}\s?[0-9]{2}\s?[0-9]{2}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Form hata mesajı göster
function showFormError(message) {
    const form = document.querySelector('#contact-form');
    let errorDiv = form.querySelector('.form-error');
    
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'form-error bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4';
        form.insertBefore(errorDiv, form.firstChild);
    }
    
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    
    // 5 saniye sonra gizle
    setTimeout(() => {
        errorDiv.style.display = 'none';
    }, 5000);
}

// Form başarı mesajı göster
function showFormSuccess(message) {
    const form = document.querySelector('#contact-form');
    let successDiv = form.querySelector('.form-success');
    
    if (!successDiv) {
        successDiv = document.createElement('div');
        successDiv.className = 'form-success bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-4';
        form.insertBefore(successDiv, form.firstChild);
    }
    
    successDiv.textContent = message;
    successDiv.style.display = 'block';
    
    // 5 saniye sonra gizle
    setTimeout(() => {
        successDiv.style.display = 'none';
    }, 5000);
}

// ============================================
// WhatsApp Mesaj Gönderme
// ============================================
function sendWhatsAppMessage(name, phone, message) {
    // WhatsApp numarası (uluslararası format, başında + olmadan)
    const whatsappNumber = '905055963216';
    
    // Mesaj formatı
    const formattedMessage = `Merhaba, Lens Optik'ten bilgi almak istiyorum.

👤 *Ad Soyad:* ${name}
📱 *Telefon:* ${phone}
💬 *Mesajım:*
${message}

Teşekkürler!`;
    
    // URL encode et
    const encodedMessage = encodeURIComponent(formattedMessage);
    
    // WhatsApp Web URL'i oluştur
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    // Yeni sekmede aç
    window.open(whatsappUrl, '_blank');
}

// ============================================
// Scroll Animasyonları
// ============================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Animasyon uygulanacak elementler
    const animateElements = document.querySelectorAll('section > div, .bg-gray-50, .bg-white');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// Scroll to Top Button
// ============================================
function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scrollToTop');
    
    if (scrollToTopBtn) {
        // Scroll pozisyonuna göre butonu göster/gizle
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });
        
        // Butona tıklandığında yukarı kaydır
        scrollToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ============================================
// Phone Search Button
// ============================================
function initPhoneSearch() {
    const phoneSearchBtn = document.getElementById('phoneSearch');
    
    if (phoneSearchBtn) {
        phoneSearchBtn.addEventListener('click', function() {
            // Site içindeki telefon numarasını bul
            const phoneNumber = findPhoneNumberOnPage();
            
            if (phoneNumber) {
                // Telefon numarasını ara
                window.location.href = `tel:${phoneNumber}`;
            } else {
                // Varsayılan numara
                window.location.href = 'tel:+905055963216';
            }
        });
    }
}

// Sayfadaki telefon numarasını bul
function findPhoneNumberOnPage() {
    // Önce sayfa içindeki telefon numaralarını ara
    const phonePatterns = [
        /\+90\s*5\d{2}\s*\d{3}\s*\d{2}\s*\d{2}/g,
        /0\s*5\d{2}\s*\d{3}\s*\d{2}\s*\d{2}/g,
        /5\d{2}\s*\d{3}\s*\d{2}\s*\d{2}/g,
        /\+905\d{9}/g,
        /05\d{10}/g
    ];
    
    const bodyText = document.body.innerText || document.body.textContent || '';
    
    for (const pattern of phonePatterns) {
        const matches = bodyText.match(pattern);
        if (matches && matches.length > 0) {
            // İlk bulunan numarayı temizle ve formatla
            let phoneNumber = matches[0].replace(/\s/g, '');
            
            // +90 ile başlamıyorsa ekle
            if (phoneNumber.startsWith('0')) {
                phoneNumber = '+90' + phoneNumber.substring(1);
            } else if (!phoneNumber.startsWith('+90')) {
                phoneNumber = '+90' + phoneNumber;
            }
            
            return phoneNumber;
        }
    }
    
    // Bulunamazsa varsayılan numara
    return '+905055963216';
}

// ============================================
// Navbar Scroll Efekti
// ============================================
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('shadow-xl');
    } else {
        header.classList.remove('shadow-xl');
    }
});

