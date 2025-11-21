// DOM Elements
const mobileToggle = document.getElementById('mobile-toggle');
const nav = document.getElementById('nav');
const navLinks = document.querySelectorAll('.nav-link');
const newsletterForm = document.getElementById('newsletter-form');

// Mobile Navigation Toggle
mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    nav.classList.toggle('active');
    document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
});

// Dropdown functionality for mobile
const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

dropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
        // On mobile, prevent the default link behavior and toggle dropdown
        if (window.innerWidth <= 768) {
            e.preventDefault();
            const dropdown = toggle.closest('.dropdown');
            const dropdownMenu = dropdown.querySelector('.dropdown-menu');
            
            // Close other dropdowns
            dropdownToggles.forEach(otherToggle => {
                if (otherToggle !== toggle) {
                    otherToggle.closest('.dropdown').classList.remove('active');
                }
            });
            
            // Toggle current dropdown
            dropdown.classList.toggle('active');
        }
    });
});

// Close mobile menu when clicking on a regular nav link (not dropdown toggle)
navLinks.forEach(link => {
    if (!link.classList.contains('dropdown-toggle')) {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = '';
            
            // Also close any open dropdowns
            dropdownToggles.forEach(toggle => {
                toggle.closest('.dropdown').classList.remove('active');
            });
        });
    }
});

// Close dropdowns when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.dropdown') && window.innerWidth <= 768) {
        dropdownToggles.forEach(toggle => {
            toggle.closest('.dropdown').classList.remove('active');
        });
    }
});

// Handle dropdown submenu clicks in mobile
document.querySelectorAll('.dropdown-menu a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            // Close mobile menu and dropdowns
            mobileToggle.classList.remove('active');
            nav.classList.remove('active');
            document.body.style.overflow = '';
            
            // Close all dropdowns
            dropdownToggles.forEach(toggle => {
                toggle.closest('.dropdown').classList.remove('active');
            });
        }
    });
});

// Smooth Scrolling for Navigation Links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Active Navigation Link
function setActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (navLink && scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            navLink.classList.add('active');
        }
    });
}

// Scroll event listener
window.addEventListener('scroll', () => {
    setActiveNavLink();
    handleScrollToTop();
    handleScrollAnimations();
});

// Statistics Counter Animation
function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-count'));
    const increment = target / 100;
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (target === 95 ? '%' : '+');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (target === 95 ? '%' : '+');
        }
    }, 30);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('loaded');
            
            // Animate counters when stats section is visible
            if (entry.target.classList.contains('stats')) {
                const counters = entry.target.querySelectorAll('.stat-number');
                counters.forEach(counter => {
                    if (counter.textContent === '0') {
                        animateCounter(counter);
                    }
                });
            }
            
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe sections for animations
document.querySelectorAll('section').forEach(section => {
    section.classList.add('loading');
    observer.observe(section);
});

// Newsletter Form Submission
newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    
    if (email) {
        // Simulate subscription
        showNotification('Uğurla abunə oldunuz! Təşəkkür edirik.', 'success');
        e.target.reset();
    }
});

// Contact Form Submission
const contactForm = document.querySelector('.contact-form');
contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(e.target);
    const data = {};
    
    // Convert FormData to object
    for (let [key, value] of formData.entries()) {
        data[key] = value;
    }
    
    // Simulate form submission
    showNotification('Mesajınız göndərildi! Tezliklə sizinlə əlaqə saxlanılacaq.', 'success');
    e.target.reset();
});

// Training Registration Buttons
document.querySelectorAll('.training-card .btn').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const trainingName = e.target.closest('.training-card').querySelector('h3').textContent;
        showModal('Təlim Qeydiyyatı', `"${trainingName}" təliminə qeydiyyat üçün əlaqə saxlayın: +994 12 555 55 55`);
    });
});

// Job Application Buttons
document.querySelectorAll('.job-card .btn').forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const jobTitle = e.target.closest('.job-card').querySelector('h3').textContent;
        showModal('İş Müraciəti', `"${jobTitle}" vəzifəsi üçün müraciət etmək istəyirsiniz? CV-nizi info@edutech.az ünvanına göndərin.`);
    });
});

// Top Bar Buttons
document.querySelectorAll('.top-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const buttonText = e.target.textContent;
        
        switch(buttonText) {
            case 'TMS':
                showModal('TMS - Təhsil İdarəetmə Sistemi', 'Təhsil proseslərini idarə etmək üçün müasir platforma. Daha ətraflı məlumat üçün əlaqə saxlayın.');
                break;
            case 'PMS':
                showModal('PMS - Layihə İdarəetmə Sistemi', 'Layihələri effektiv idarə etmək üçün professional sistem. Ətraflı məlumat üçün əlaqə saxlayın.');
                break;
            case 'CRTF':
                showModal('CRTF - Sertifikat Sistemi', 'Beynəlxalq standartlara uyğun sertifikat proqramları. Ətraflı məlumat üçün əlaqə saxlayın.');
                break;
            case 'Qeydiyyat':
                showRegistrationModal();
                break;
        }
    });
});

// Notification System
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        animation: slideInRight 0.5s ease;
        max-width: 400px;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        .notification-close {
            background: none;
            border: none;
            color: white;
            font-size: 18px;
            cursor: pointer;
            margin-left: auto;
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Modal System
function showModal(title, content) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal">
            <div class="modal-header">
                <h3>${title}</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-content">
                <p>${content}</p>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary modal-ok">Tamam</button>
            </div>
        </div>
    `;
    
    // Add styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;
    
    const modalContent = modal.querySelector('.modal');
    modalContent.style.cssText = `
        background: white;
        border-radius: 15px;
        max-width: 500px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        animation: scaleIn 0.3s ease;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        @keyframes scaleIn {
            from { transform: scale(0.7); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
        }
        .modal-header {
            padding: 20px 25px 15px;
            border-bottom: 1px solid #eee;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .modal-header h3 {
            margin: 0;
            color: #333;
        }
        .modal-close {
            background: none;
            border: none;
            font-size: 24px;
            cursor: pointer;
            color: #999;
        }
        .modal-content {
            padding: 20px 25px;
        }
        .modal-content p {
            margin: 0;
            line-height: 1.6;
            color: #666;
        }
        .modal-footer {
            padding: 15px 25px 20px;
            text-align: right;
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(modal);
    
    // Close modal
    function closeModal() {
        modal.remove();
    }
    
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-ok').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// Registration Modal
function showRegistrationModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal registration-modal">
            <div class="modal-header">
                <h3>Qeydiyyat</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-content">
                <form class="registration-form">
                    <div class="form-row">
                        <div class="form-group">
                            <input type="text" placeholder="Ad" required>
                        </div>
                        <div class="form-group">
                            <input type="text" placeholder="Soyad" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <input type="email" placeholder="E-mail" required>
                    </div>
                    <div class="form-group">
                        <input type="tel" placeholder="Telefon" required>
                    </div>
                    <div class="form-group">
                        <select required>
                            <option value="">İstiqamət seçin</option>
                            <option value="programming">Proqramlaşdırma</option>
                            <option value="design">Dizayn</option>
                            <option value="data-science">Data Science</option>
                            <option value="other">Digər</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <textarea placeholder="Əlavə məlumat" rows="3"></textarea>
                    </div>
                </form>
            </div>
            <div class="modal-footer">
                <button class="btn btn-outline modal-cancel">Ləğv et</button>
                <button class="btn btn-primary modal-submit">Qeydiyyat</button>
            </div>
        </div>
    `;
    
    // Apply modal styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease;
    `;
    
    const modalContent = modal.querySelector('.modal');
    modalContent.style.cssText = `
        background: white;
        border-radius: 15px;
        max-width: 600px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        animation: scaleIn 0.3s ease;
    `;
    
    // Add form styles
    const style = document.createElement('style');
    style.textContent = `
        .registration-form .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 15px;
        }
        .registration-form .form-group {
            margin-bottom: 15px;
        }
        .registration-form input,
        .registration-form select,
        .registration-form textarea {
            width: 100%;
            padding: 12px 15px;
            border: 1px solid #ddd;
            border-radius: 8px;
            font-family: inherit;
            transition: border-color 0.3s ease;
        }
        .registration-form input:focus,
        .registration-form select:focus,
        .registration-form textarea:focus {
            outline: none;
            border-color: #667eea;
        }
        .registration-form textarea {
            resize: vertical;
        }
        .modal-footer {
            display: flex;
            gap: 15px;
            justify-content: flex-end;
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(modal);
    
    // Handle form submission
    modal.querySelector('.modal-submit').addEventListener('click', () => {
        const form = modal.querySelector('.registration-form');
        const inputs = form.querySelectorAll('input[required], select[required]');
        let valid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                valid = false;
                input.style.borderColor = '#ff6b6b';
            } else {
                input.style.borderColor = '#ddd';
            }
        });
        
        if (valid) {
            modal.remove();
            showNotification('Qeydiyyatınız uğurla tamamlandı! Tezliklə sizinlə əlaqə saxlanılacaq.', 'success');
        }
    });
    
    // Close modal
    function closeModal() {
        modal.remove();
    }
    
    modal.querySelector('.modal-close').addEventListener('click', closeModal);
    modal.querySelector('.modal-cancel').addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// Scroll to Top Button
function createScrollToTopButton() {
    const button = document.createElement('button');
    button.className = 'scroll-top';
    button.innerHTML = '<i class="fas fa-arrow-up"></i>';
    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    document.body.appendChild(button);
    return button;
}

const scrollTopButton = createScrollToTopButton();

function handleScrollToTop() {
    if (window.scrollY > 300) {
        scrollTopButton.classList.add('show');
    } else {
        scrollTopButton.classList.remove('show');
    }
}

// Scroll Animations
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.loading:not(.loaded)');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('loaded');
        }
    });
}

// Parallax Effect for Hero Section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    }
});

// Typing Animation for Hero Title
function typeWriter() {
    const title = document.querySelector('.hero-title');
    if (!title) return;
    
    const text = title.textContent;
    title.textContent = '';
    title.style.opacity = '1';
    
    let i = 0;
    function type() {
        if (i < text.length) {
            title.textContent += text.charAt(i);
            i++;
            setTimeout(type, 100);
        }
    }
    type();
}

// Cosmic Particles Effect
function createCosmicParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'cosmic-particles';
    document.body.appendChild(particlesContainer);
    
    setInterval(() => {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 3 + 1}px;
            height: ${Math.random() * 3 + 1}px;
            background: ${['#3b82f6', '#8b5cf6', '#f59e0b'][Math.floor(Math.random() * 3)]};
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: 100%;
            opacity: ${Math.random() * 0.8 + 0.2};
            box-shadow: 0 0 ${Math.random() * 10 + 5}px currentColor;
            pointer-events: none;
            animation: floatUp ${Math.random() * 3 + 4}s linear infinite;
        `;
        
        particlesContainer.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 7000);
    }, 2000);
}

// Add floating animation
const floatUpAnimation = `
    @keyframes floatUp {
        to {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
const style = document.createElement('style');
style.textContent = floatUpAnimation;
document.head.appendChild(style);

// Scroll Progress Bar
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// Magnetic Effect for Interactive Elements
function addMagneticEffect() {
    const magneticElements = document.querySelectorAll('.btn, .top-btn, .nav-link');
    
    magneticElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            element.style.transform = `translate3d(${x * 0.1}px, ${y * 0.1}px, 0) rotateX(${y * 0.05}deg) rotateY(${x * 0.05}deg)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'translate3d(0, 0, 0) rotateX(0) rotateY(0)';
        });
    });
}

// Advanced Scroll Animations
function enhancedScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('animated');
                    
                    // Add stagger effect for child elements
                    const children = entry.target.querySelectorAll('.stat-item, .about-item, .activity-card, .news-card, .project-card, .training-card, .job-card, .partner-item');
                    children.forEach((child, childIndex) => {
                        setTimeout(() => {
                            child.style.animation = `fadeInUp 0.8s ease forwards ${childIndex * 0.1}s`;
                        }, childIndex * 100);
                    });
                }, index * 200);
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('section').forEach(section => {
        section.classList.add('animate-on-scroll');
        observer.observe(section);
    });
}

// Add fadeInUp animation
const fadeInUpAnimation = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
const fadeInUpStyle = document.createElement('style');
fadeInUpStyle.textContent = fadeInUpAnimation;
document.head.appendChild(fadeInUpStyle);

// 3D Tilt Effect for Cards
function add3DTiltEffect() {
    const cards = document.querySelectorAll('.stat-item, .about-item, .activity-card, .news-card, .project-card, .training-card, .job-card, .partner-item');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
}

// Parallax Effect Enhancement
function enhancedParallax() {
    const parallaxElements = [
        { selector: '.hero', speed: 0.5 },
        { selector: '.hero-graphic', speed: 0.3 },
        { selector: '.about::before', speed: 0.2 },
        { selector: '.newsletter::before', speed: 0.4 }
    ];
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(({ selector, speed }) => {
            const element = document.querySelector(selector);
            if (element) {
                const yPos = scrolled * speed;
                element.style.transform = `translateY(${yPos}px)`;
            }
        });
    });
}

// Typing Effect Enhancement
function enhancedTypeWriter() {
    const title = document.querySelector('.hero-title');
    if (!title) return;
    
    const text = title.innerHTML;
    title.innerHTML = '';
    title.style.opacity = '1';
    
    let i = 0;
    function type() {
        if (i < text.length) {
            if (text.charAt(i) === '<') {
                // Handle HTML tags
                const tagEnd = text.indexOf('>', i);
                title.innerHTML += text.substring(i, tagEnd + 1);
                i = tagEnd + 1;
            } else {
                title.innerHTML += text.charAt(i);
                i++;
            }
            setTimeout(type, 50);
        } else {
            // Add cursor blink animation
            title.innerHTML += '<span class="cursor">|</span>';
            const cursorStyle = `
                .cursor {
                    animation: blink 1s infinite;
                    color: #f59e0b;
                }
                @keyframes blink {
                    0%, 50% { opacity: 1; }
                    51%, 100% { opacity: 0; }
                }
            `;
            const cursorStyleSheet = document.createElement('style');
            cursorStyleSheet.textContent = cursorStyle;
            document.head.appendChild(cursorStyleSheet);
        }
    }
    type();
}

// Smooth Color Transitions
function addColorTransitions() {
    const colorElements = document.querySelectorAll('.nav-link, .btn, .top-btn');
    colorElements.forEach(element => {
        element.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
    });
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all futuristic effects
    createCosmicParticles();
    createScrollProgress();
    addMagneticEffect();
    enhancedScrollAnimations();
    add3DTiltEffect();
    enhancedParallax();
    addColorTransitions();
    
    // Trigger initial animations
    setTimeout(() => {
        handleScrollAnimations();
        enhancedTypeWriter();
    }, 500);
    
    // Add pulse class to interactive elements
    document.querySelectorAll('.btn, .stat-item, .about-item, .activity-card').forEach(el => {
        el.classList.add('pulse-on-hover', 'magnetic-effect');
    });
});

// Service Worker Registration (for PWA features)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then((registration) => {
                console.log('SW registered: ', registration);
            })
            .catch((registrationError) => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Dark Mode Toggle (Optional Feature)
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', document.body.classList.contains('dark-mode'));
}

// Initialize dark mode from localStorage
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark-mode');
}

// Add dark mode styles
const darkModeStyles = `
    .dark-mode {
        --bg-color: #1a1a1a;
        --text-color: #fff;
        --card-bg: #2a2a2a;
        --border-color: #333;
    }
    
    .dark-mode .header {
        background: #1a1a1a;
        border-bottom: 1px solid #333;
    }
    
    .dark-mode .about,
    .dark-mode .partners,
    .dark-mode .projects,
    .dark-mode .career {
        background: #0f0f0f;
    }
    
    .dark-mode .about-item,
    .dark-mode .activity-card,
    .dark-mode .news-card,
    .dark-mode .project-card,
    .dark-mode .training-card,
    .dark-mode .job-card,
    .dark-mode .partner-item {
        background: #2a2a2a;
        color: #fff;
    }
    
    .dark-mode .contact-form {
        background: #2a2a2a;
    }
    
    .dark-mode .form-group input,
    .dark-mode .form-group textarea,
    .dark-mode .form-group select {
        background: #1a1a1a;
        color: #fff;
        border-color: #333;
    }
`;

// Add dark mode styles to head
const darkModeStyleSheet = document.createElement('style');
darkModeStyleSheet.textContent = darkModeStyles;
document.head.appendChild(darkModeStyleSheet);

// Partner Category Tabs Functionality
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing partner categories...');
    
    // Wait for everything to be fully loaded
    window.addEventListener('load', function() {
        initializePartnerCategories();
    });
    
    // Also try to initialize immediately
    setTimeout(initializePartnerCategories, 500);
});

function initializePartnerCategories() {
    const categoryTabs = document.querySelectorAll('.category-tab');
    const categoryContents = document.querySelectorAll('.category-content');
    
    console.log('Initializing partner categories...');
    console.log('Found tabs:', categoryTabs.length);
    console.log('Found contents:', categoryContents.length);
    
    // If elements don't exist, we're probably not on the partners page
    if (categoryTabs.length === 0 || categoryContents.length === 0) {
        console.log('No partner category elements found - skipping initialization');
        return;
    }
    
    // Make sure all content is visible initially
    categoryContents.forEach(content => {
        content.style.display = 'block';
        content.style.opacity = '1';
        content.style.visibility = 'visible';
        content.classList.remove('hidden');
        console.log('Showing content:', content.getAttribute('data-category'));
    });
    
    // Add click handlers to tabs
    categoryTabs.forEach((tab, index) => {
        console.log('Adding handler to tab:', tab.getAttribute('data-category'));
        
        tab.addEventListener('click', function() {
            const clickedCategory = this.getAttribute('data-category');
            console.log('Tab clicked:', clickedCategory);
            
            // Update active tab
            categoryTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Show/hide content based on selection
            if (clickedCategory === 'all') {
                // Show all categories
                categoryContents.forEach(content => {
                    content.style.display = 'block';
                    content.style.opacity = '1';
                    content.style.visibility = 'visible';
                    content.classList.remove('hidden');
                });
                console.log('Showing all categories');
            } else {
                // Show only selected category
                categoryContents.forEach(content => {
                    const contentCategory = content.getAttribute('data-category');
                    if (contentCategory === clickedCategory) {
                        content.style.display = 'block';
                        content.style.opacity = '1';
                        content.style.visibility = 'visible';
                        content.classList.remove('hidden');
                        console.log('Showing category:', contentCategory);
                    } else {
                        content.style.display = 'none';
                        content.style.opacity = '0';
                        content.style.visibility = 'hidden';
                        content.classList.add('hidden');
                        console.log('Hiding category:', contentCategory);
                    }
                });
            }
            
            // Scroll to content area
            setTimeout(() => {
                const partnersContent = document.querySelector('.partners-content');
                if (partnersContent) {
                    partnersContent.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }, 100);
        });
    });
    
    console.log('Partner categories initialized successfully');
}