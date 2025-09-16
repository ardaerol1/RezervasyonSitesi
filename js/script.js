// Galeri Resimleri
const galleryImages = [
    {
        src: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        alt: 'Tek Kişilik Oda',
        category: 'rooms'
    },
    {
        src: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        alt: 'Çift Kişilik Oda',
        category: 'rooms'
    },
    {
        src: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        alt: 'Aile Odası',
        category: 'rooms'
    },
    {
        src: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        alt: 'Mutfak',
        category: 'common'
    },
    {
        src: 'https://images.unsplash.com/photo-1586105251261-72a756497a11?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        alt: 'Oturma Alanı',
        category: 'common'
    },
    {
        src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        alt: 'Banyo',
        category: 'common'
    },
    {
        src: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        alt: 'Bahçe',
        category: 'exterior'
    },
    {
        src: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        alt: 'Ev Dışı',
        category: 'exterior'
    },
    {
        src: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        alt: 'Yatak Odası Detay',
        category: 'rooms'
    }
];

// Değişkenler
let currentImageIndex = 0;
let isMenuOpen = false;

// HTML elementleri
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const galleryGrid = document.getElementById('gallery-grid');
const galleryModal = document.getElementById('galleryModal');
const modalImage = document.getElementById('modalImage');
const imageCounter = document.getElementById('imageCounter');
const reservationForm = document.getElementById('reservationForm');

// Sayfa yüklendiğinde başlat
document.addEventListener('DOMContentLoaded', function() {
    initializeGallery();
    initializeNavigation();
    initializeScrollEffects();
    initializeForm();
    setMinDate();
});

// Menü fonksiyonları
function initializeNavigation() {
    // Mobil menü aç/kapat
    navToggle.addEventListener('click', toggleMobileMenu);
    
    // Link tıklayınca menüyü kapat
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // Scroll ile aktif linki güncelle
    window.addEventListener('scroll', updateActiveNavLink);
    
    // Yumuşak scroll
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Menü yüksekliği için
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

function toggleMobileMenu() {
    isMenuOpen = !isMenuOpen;
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
}

function closeMobileMenu() {
    isMenuOpen = false;
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Galeri fonksiyonları
function initializeGallery() {
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = '';
    
    galleryImages.forEach((image, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="${image.src}" alt="${image.alt}" loading="lazy">
            <div class="gallery-overlay">
                <i class="fas fa-search-plus"></i>
            </div>
        `;
        
        galleryItem.addEventListener('click', () => openGallery(index));
        galleryGrid.appendChild(galleryItem);
    });
}

function openGallery(index) {
    currentImageIndex = index;
    updateModalImage();
    galleryModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    // Klavye dinleyici ekle
    document.addEventListener('keydown', handleGalleryKeyboard);
}

function closeGallery() {
    galleryModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    
    // Klavye dinleyici kaldır
    document.removeEventListener('keydown', handleGalleryKeyboard);
}

function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    updateModalImage();
}

function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    updateModalImage();
}

function updateModalImage() {
    if (modalImage && imageCounter) {
        modalImage.src = galleryImages[currentImageIndex].src;
        modalImage.alt = galleryImages[currentImageIndex].alt;
        imageCounter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
    }
}

function handleGalleryKeyboard(e) {
    if (e.key === 'Escape') {
        closeGallery();
    } else if (e.key === 'ArrowLeft') {
        prevImage();
    } else if (e.key === 'ArrowRight') {
        nextImage();
    }
}

// Dışına tıklayınca kapat
window.addEventListener('click', function(e) {
    if (e.target === galleryModal) {
        closeGallery();
    }
});

// Scroll efektleri
function initializeScrollEffects() {
    // Scroll'da menü arka planı
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
    
    // Animasyonlar için observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Animasyon için elementleri izle
    const animatedElements = document.querySelectorAll('.about-card, .room-card, .gallery-item, .info-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Form fonksiyonları
function initializeForm() {
    if (!reservationForm) return;
    
    reservationForm.addEventListener('submit', handleFormSubmit);
    
    // Anlık doğrulama
    const inputs = reservationForm.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
    
    // Tarih doğrulama
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput && checkoutInput) {
        checkinInput.addEventListener('change', function() {
            const checkinDate = new Date(this.value);
            const nextDay = new Date(checkinDate);
            nextDay.setDate(nextDay.getDate() + 1);
            
            checkoutInput.min = nextDay.toISOString().split('T')[0];
            
            if (checkoutInput.value && new Date(checkoutInput.value) <= checkinDate) {
                checkoutInput.value = nextDay.toISOString().split('T')[0];
            }
        });
    }
}

function setMinDate() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput) {
        checkinInput.min = today.toISOString().split('T')[0];
    }
    
    if (checkoutInput) {
        checkoutInput.min = tomorrow.toISOString().split('T')[0];
    }
}

function validateField(e) {
    const field = e.target;
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    // Mevcut hatayı temizle
    clearFieldError(e);
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = 'Bu alan zorunludur';
    }
    
    // E-posta doğrulama
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            errorMessage = 'Geçerli bir e-posta adresi giriniz';
        }
    }
    
    // Telefon doğrulama
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[+]?[0-9\s\-\(\)]{10,}$/;
        if (!phoneRegex.test(value)) {
            isValid = false;
            errorMessage = 'Geçerli bir telefon numarası giriniz';
        }
    }
    
    // Tarih doğrulama
    if (field.type === 'date' && value) {
        const selectedDate = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            isValid = false;
            errorMessage = 'Geçmiş bir tarih seçemezsiniz';
        }
    }
    
    if (!isValid) {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    field.style.borderColor = '#e74c3c';
    
    // Mevcut hata mesajını kaldır
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Hata mesajı ekle
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.fontSize = '0.875rem';
    errorDiv.style.marginTop = '0.25rem';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
}

function clearFieldError(e) {
    const field = e.target;
    field.style.borderColor = '#e9ecef';
    
    const errorMessage = field.parentNode.querySelector('.error-message');
    if (errorMessage) {
        errorMessage.remove();
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    // Tüm alanları doğrula
    const formInputs = reservationForm.querySelectorAll('input[required], select[required]');
    let isFormValid = true;
    
    formInputs.forEach(input => {
        const event = { target: input };
        if (!validateField(event)) {
            isFormValid = false;
        }
    });
    
    // Ek tarih doğrulama
    const checkinDate = new Date(document.getElementById('checkin').value);
    const checkoutDate = new Date(document.getElementById('checkout').value);
    
    if (checkoutDate <= checkinDate) {
        isFormValid = false;
        showFieldError(document.getElementById('checkout'), 'Çıkış tarihi, giriş tarihinden sonra olmalıdır');
    }
    
    if (!isFormValid) {
        showNotification('Lütfen tüm alanları doğru şekilde doldurunuz', 'error');
        return;
    }
    
    // Yükleme durumu göster
    const submitBtn = reservationForm.querySelector('.btn-submit');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Gönderiliyor...';
    submitBtn.disabled = true;
    
    // Form gönderimini simüle et (gerçek form işleme ile değiştir)
    setTimeout(() => {
        showNotification('Rezervasyon talebiniz başarıyla gönderildi! En kısa sürede size dönüş yapacağız.', 'success');
        reservationForm.reset();
        setMinDate(); // Minimum tarihleri sıfırla
        
        // Butonu sıfırla
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }, 2000);
}

// Bildirim Sistemi
function showNotification(message, type = 'info') {
    // Mevcut bildirimleri kaldır
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    
    // Bildirim stilleri
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        z-index: 9999;
        max-width: 400px;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-family: inherit;
    `;
    
    // Tip bazlı stiller
    const colors = {
        success: { bg: '#d4edda', border: '#c3e6cb', text: '#155724' },
        error: { bg: '#f8d7da', border: '#f5c6cb', text: '#721c24' },
        info: { bg: '#d1ecf1', border: '#bee5eb', text: '#0c5460' }
    };
    
    const color = colors[type] || colors.info;
    notification.style.backgroundColor = color.bg;
    notification.style.borderLeft = `4px solid ${color.border}`;
    notification.style.color = color.text;
    
    document.body.appendChild(notification);
    
    // İçeri kaydırma animasyonu
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // 5 saniye sonra otomatik kaldır
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        info: 'info-circle'
    };
    return icons[type] || icons.info;
}

// Yardımcı Fonksiyonlar
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Yumuşak üste scroll
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Üste scroll butonu ekle
window.addEventListener('scroll', debounce(function() {
    const scrollButton = document.getElementById('scrollToTop');
    if (window.scrollY > 300) {
        if (!scrollButton) {
            createScrollButton();
        } else {
            scrollButton.style.display = 'block';
        }
    } else if (scrollButton) {
        scrollButton.style.display = 'none';
    }
}, 100));

function createScrollButton() {
    const button = document.createElement('button');
    button.id = 'scrollToTop';
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 1.2rem;
        z-index: 1000;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
    `;
    
    button.addEventListener('click', scrollToTop);
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.3)';
    });
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
    });
    
    document.body.appendChild(button);
}

// Performans optimizasyonu
function lazyLoadImages() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        const lazyImages = document.querySelectorAll('img[data-src]');
        lazyImages.forEach(img => imageObserver.observe(img));
    }
}

document.addEventListener('DOMContentLoaded', lazyLoadImages);

// Galeri'ye oda resimlerini ekle
function addRoomImages() {
    const roomImages = document.querySelectorAll('.room-image img');
    roomImages.forEach((img, index) => {
        if (!img.src || img.src.includes('room')) {
            img.src = galleryImages[index]?.src || galleryImages[0].src;
        }
    });
}

// Oda resimlerini başlat
document.addEventListener('DOMContentLoaded', addRoomImages);