// ENIGMA E-Cell Website JavaScript - Fixed Navigation and Modals

// Global variables
let isLoaded = false;

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 ENIGMA E-Cell website starting...');
    
    // Initialize core functionality immediately
    initCoreFeatures();
    
    // Initialize other features after a short delay
    setTimeout(() => {
        initSecondaryFeatures();
        isLoaded = true;
        console.log('✅ All features initialized');
    }, 500);
});

// Core features that need to work immediately
function initCoreFeatures() {
    initLoadingScreen();
    initNavigation();
    initSmoothScrolling();  
    initMobileMenu();
    initVideoAutoplay();
    initLearnMoreButtons();
}

// Secondary features for enhancement
function initSecondaryFeatures() {
    initParticleSystem();
    initScrollAnimations();
    initTypewriterEffect();
    initInteractiveElements();
    initParallaxEffects();
    initScrollProgress();
    initEventHandlers();
    initLogoAnimations();
}

// Fixed Smooth Scrolling
function initSmoothScrolling() {
    console.log('🔗 Initializing smooth scrolling...');
    
    // Navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-target') || this.getAttribute('href').substring(1);
            console.log('🎯 Navigating to:', targetId);
            scrollToSection(targetId);
            closeMobileMenu();
        });
    });
    
    // Hero CTA button
    const heroCTA = document.querySelector('.hero-cta');
    if (heroCTA) {
        heroCTA.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-target') || 'about';
            console.log('🚀 Hero CTA clicked, scrolling to:', targetId);
            scrollToSection(targetId);
        });
    }
    
    // Scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-target') || 'about';
            console.log('⬇️ Scroll indicator clicked, scrolling to:', targetId);
            scrollToSection(targetId);
        });
    }
    
    // Logo click handlers to scroll to top
    const navbarLogo = document.querySelector('.navbar-logo');
    const logoText = document.querySelector('.logo-text');
    const heroLogo = document.querySelector('.hero-logo');
    
    [navbarLogo, logoText, heroLogo].forEach(element => {
        if (element) {
            element.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('🏠 Logo clicked, scrolling to top');
                scrollToSection('home');
            });
            element.style.cursor = 'pointer';
        }
    });
    
    console.log('✅ Smooth scrolling initialized');
}

// Utility function to scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const navbar = document.querySelector('.navbar');
        const navbarHeight = navbar ? navbar.offsetHeight : 80;
        const targetPosition = section.offsetTop - navbarHeight - 20;
        
        console.log(`📍 Scrolling to ${sectionId} at position:`, targetPosition);
        
        window.scrollTo({
            top: Math.max(0, targetPosition),
            behavior: 'smooth'
        });
    } else {
        console.warn('❌ Section not found:', sectionId);
    }
}

// Fixed Learn More Buttons
function initLearnMoreButtons() {
    console.log('📚 Setting up Learn More buttons...');
    
    // Wait for DOM to be fully ready
    setTimeout(() => {
        const learnMoreButtons = document.querySelectorAll('.learn-more-btn');
        console.log('Found Learn More buttons:', learnMoreButtons.length);
        
        learnMoreButtons.forEach((button, index) => {
            const eventName = button.getAttribute('data-event');
            console.log(`Setting up button ${index + 1} for event:`, eventName);
            
            button.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                console.log('🎯 Learn More clicked for:', eventName);
                showEventModal(eventName);
            });
        });
    }, 1000);
}

// Enhanced Event Modal
function showEventModal(eventName) {
    console.log('🎪 Showing modal for:', eventName);
    
    // Remove any existing modals
    const existingModals = document.querySelectorAll('.event-modal');
    existingModals.forEach(modal => modal.remove());
    
    // Event descriptions
    const eventData = {
        'IDEATHON': {
            title: 'IDEATHON',
            icon: 'fas fa-brain',
            description: 'Ideathon, a national level business competition organized by E-Cell is the flagship event for the technofest of NMIT. This is an Innovative, Intense, and brainstorming event which encourages new and modern ideas to solve real-life issues. It provides a platform to shape the future with true potential and creativity. Few genuine ideas will be given a one-time opportunity to get incubated.',
            features: ['💡 National Level Competition', '🏆 Flagship Event', '🚀 Incubation Opportunities', '🧠 Innovation Focus']
        },
        'INCEPTION': {
            title: 'INCEPTION',
            icon: 'fas fa-rocket',
            description: 'Inception provides a platform to shape the future with true potential and creativity. Where genuine ideas get the opportunity to be incubated and transformed into reality through our structured program with mentorship and resources.',
            features: ['🌟 Idea Incubation', '👥 Mentorship Program', '📈 Growth Support', '🎯 Success Platform']
        },
        'WORKSHOPS': {
            title: 'WORKSHOPS',
            icon: 'fas fa-tools',
            description: 'Our workshops are hands-on learning experiences designed to equip aspiring entrepreneurs with practical skills and knowledge needed to build successful ventures in today\'s competitive market.',
            features: ['🛠️ Hands-on Learning', '📚 Practical Skills', '👨‍🏫 Expert Instructors', '💼 Industry Insights']
        }
    };
    
    const event = eventData[eventName] || {
        title: eventName,
        icon: 'fas fa-lightbulb',
        description: `Learn more about our ${eventName.toLowerCase()} and discover how it can help you develop your entrepreneurial journey.`,
        features: ['🚀 Coming Soon', '📅 Stay Tuned', '💡 Exciting Updates', '🎉 Great Opportunities']
    };
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'event-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 999999;
        opacity: 0;
        backdrop-filter: blur(10px);
        transition: opacity 0.3s ease;
    `;
    
    // Create content
    const content = document.createElement('div');
    content.style.cssText = `
        background: var(--color-surface);
        padding: 2.5rem;
        border-radius: 16px;
        max-width: 700px;
        width: 90%;
        max-height: 85vh;
        overflow-y: auto;
        margin: 2rem;
        text-align: center;
        transform: scale(0.8) translateY(50px);
        transition: all 0.4s ease;
        border: 1px solid var(--color-card-border);
        box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
        position: relative;
    `;
    
    const featuresHtml = event.features.map(feature => `<li style="padding: 0.5rem 0; color: var(--color-text-secondary); font-size: var(--font-size-md);">${feature}</li>`).join('');
    
    content.innerHTML = `
        <button class="modal-close-x" style="position: absolute; top: 1rem; right: 1rem; background: none; border: none; font-size: 1.5rem; color: var(--color-text-secondary); cursor: pointer; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; border-radius: 50%; transition: all 0.2s ease;">
            <i class="fas fa-times"></i>
        </button>
        
        <div style="margin-bottom: 2rem;">
            <div style="width: 90px; height: 90px; background: linear-gradient(135deg, var(--color-primary), var(--color-teal-400)); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem; animation: modalIconPulse 2s ease-in-out infinite; box-shadow: 0 10px 30px rgba(var(--color-primary-rgb, 33, 128, 141), 0.3);">
                <i class="${event.icon}" style="color: var(--color-cream-100); font-size: 2.2rem;"></i>
            </div>
            
            <h2 style="color: var(--color-primary); margin-bottom: 1.5rem; font-size: 2.2rem; font-weight: var(--font-weight-bold); letter-spacing: -0.02em;">${event.title}</h2>
            
            <p style="color: var(--color-text-secondary); margin-bottom: 2rem; line-height: 1.7; font-size: var(--font-size-lg); text-align: left;">
                ${event.description}
            </p>
            
            <div style="background: var(--color-bg-1); padding: 2rem; border-radius: 12px; margin-bottom: 2rem; text-align: left;">
                <h4 style="color: var(--color-text); margin-bottom: 1rem; font-size: var(--font-size-lg); font-weight: var(--font-weight-semibold);">Key Highlights:</h4>
                <ul style="list-style: none; padding: 0; margin: 0;">
                    ${featuresHtml}
                </ul>
            </div>
            
            <div style="background: linear-gradient(135deg, var(--color-bg-3), var(--color-bg-4)); padding: 1.5rem; border-radius: 12px; margin-bottom: 2rem;">
                <p style="color: var(--color-text); font-weight: var(--font-weight-medium); margin: 0; font-size: var(--font-size-md);">
                    🚀 Registration details and dates will be announced soon. Stay connected for updates!
                </p>
            </div>
        </div>
        
        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
            <button class="btn btn--primary modal-close-btn" style="padding: 1rem 2rem; font-size: var(--font-size-lg); min-width: 140px;">
                <span>Awesome!</span>
                <i class="fas fa-thumbs-up" style="margin-left: 8px;"></i>
            </button>
            <button class="btn btn--outline modal-close-btn" style="padding: 1rem 2rem; font-size: var(--font-size-lg); min-width: 120px;">
                <span>Close</span>
                <i class="fas fa-times" style="margin-left: 8px;"></i>
            </button>
        </div>
    `;
    
    modal.appendChild(content);
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Animate in
    setTimeout(() => {
        modal.style.opacity = '1';
        content.style.transform = 'scale(1) translateY(0)';
    }, 10);
    
    // Close button functionality
    const closeButtons = modal.querySelectorAll('.modal-close-btn, .modal-close-x');
    closeButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal(modal);
        });
    });
    
    // Close on backdrop click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal(modal);
        }
    });
    
    // Close on Escape key
    const handleEscape = (e) => {
        if (e.key === 'Escape') {
            closeModal(modal);
            document.removeEventListener('keydown', handleEscape);
        }
    };
    document.addEventListener('keydown', handleEscape);
    
    // Add required styles if not exists
    if (!document.querySelector('#modal-styles')) {
        const style = document.createElement('style');
        style.id = 'modal-styles';
        style.textContent = `
            @keyframes modalIconPulse {
                0%, 100% { transform: scale(1); }
                50% { transform: scale(1.05); }
            }
            .modal-close-x:hover {
                background: var(--color-secondary) !important;
                color: var(--color-text) !important;
            }
        `;
        document.head.appendChild(style);
    }
    
    console.log('✅ Modal displayed successfully');
}

// Close modal utility
function closeModal(modal) {
    const content = modal.querySelector('div');
    
    modal.style.opacity = '0';
    if (content) {
        content.style.transform = 'scale(0.8) translateY(50px)';
    }
    
    document.body.style.overflow = '';
    
    setTimeout(() => {
        if (modal.parentNode) {
            modal.remove();
        }
    }, 400);
}

// Video Autoplay Initialization
function initVideoAutoplay() {
    const heroVideo = document.querySelector('.hero-video');
    if (!heroVideo) {
        console.warn('⚠️ Hero video element not found');
        return;
    }
    
    console.log('🎥 Initializing hero video...');
    
    // Set video properties
    heroVideo.muted = true;
    heroVideo.autoplay = true;
    heroVideo.loop = true;
    heroVideo.playsInline = true;
    heroVideo.controls = false;
    
    // Handle autoplay
    const playVideo = async () => {
        try {
            await heroVideo.play();
            console.log('✅ Hero video playing successfully');
            heroVideo.style.opacity = '1';
        } catch (error) {
            console.log('⚠️ Video autoplay blocked:', error.message);
            
            // Fallback: play on first user interaction
            const playOnInteraction = async () => {
                try {
                    await heroVideo.play();
                    console.log('✅ Video started after user interaction');
                    heroVideo.style.opacity = '1';
                    document.removeEventListener('click', playOnInteraction);
                    document.removeEventListener('touchstart', playOnInteraction);
                } catch (err) {
                    console.log('❌ Video failed to play:', err.message);
                }
            };
            
            document.addEventListener('click', playOnInteraction, { once: true });
            document.addEventListener('touchstart', playOnInteraction, { once: true });
        }
    };
    
    // Try to play after video loads
    if (heroVideo.readyState >= 2) {
        playVideo();
    } else {
        heroVideo.addEventListener('canplay', playVideo, { once: true });
    }
    
    // Error handling
    heroVideo.addEventListener('error', (e) => {
        console.warn('❌ Hero video error:', e);
        heroVideo.style.display = 'none';
    });
}

// Logo Animations
function initLogoAnimations() {
    const navbarLogo = document.querySelector('.navbar-logo');
    const heroLogo = document.querySelector('.hero-logo');
    
    // Navbar logo interactions
    if (navbarLogo) {
        navbarLogo.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(5deg)';
        });
        
        navbarLogo.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    }
    
    // Hero logo interactions
    if (heroLogo) {
        heroLogo.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) rotate(-5deg)';
        });
        
        heroLogo.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1) rotate(0deg)';
        });
    }
}

// Loading Screen Animation
function initLoadingScreen() {
    const loadingScreen = document.getElementById('loading-screen');
    if (!loadingScreen) return;
    
    const hideLoading = () => {
        loadingScreen.classList.add('hidden');
        setTimeout(() => {
            if (loadingScreen.parentNode) {
                loadingScreen.remove();
            }
            startHeroAnimations();
        }, 500);
    };
    
    window.addEventListener('load', () => {
        setTimeout(hideLoading, 1500);
    });
    
    setTimeout(hideLoading, 3000);
}

// Hero Animations
function startHeroAnimations() {
    const heroElements = [
        '.hero-title',
        '.hero-subtitle', 
        '.hero-description',
        '.hero-cta'
    ];
    
    heroElements.forEach((selector, index) => {
        const element = document.querySelector(selector);
        if (element) {
            setTimeout(() => {
                element.classList.add('visible');
            }, index * 200);
        }
    });
    
    setTimeout(() => {
        const scrollIndicator = document.querySelector('.scroll-indicator');
        if (scrollIndicator) {
            scrollIndicator.style.opacity = '1';
        }
    }, 1000);
}

// Navigation functionality
function initNavigation() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    let ticking = false;
    
    function updateNavbar() {
        const scrollY = window.scrollY;
        
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        updateActiveNavLink();
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    });
}

// Update active navigation link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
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
        const linkTarget = link.getAttribute('data-target') || link.getAttribute('href').substring(1);
        if (linkTarget === currentSection) {
            link.classList.add('active');
        }
    });
}

// Mobile Menu functionality
function initMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    
    if (!mobileMenu || !navMenu) return;
    
    mobileMenu.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        mobileMenu.classList.toggle('active');
        navMenu.classList.toggle('active');
        
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    document.addEventListener('click', function(e) {
        if (!navMenu.contains(e.target) && !mobileMenu.contains(e.target)) {
            closeMobileMenu();
        }
    });
}

// Close mobile menu utility
function closeMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('nav-menu');
    
    if (mobileMenu && navMenu) {
        mobileMenu.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Particle System
function initParticleSystem() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 4 + 2;
        const startX = Math.random() * window.innerWidth;
        const duration = Math.random() * 3000 + 4000;
        
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${startX}px;
            animation-duration: ${duration}ms;
        `;
        
        particlesContainer.appendChild(particle);
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, duration);
    }
    
    setInterval(createParticle, 500);
    
    for (let i = 0; i < 10; i++) {
        setTimeout(createParticle, i * 100);
    }
}

// Scroll Animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in-up, .section-header, .quote-section, .about-content, .event-card, .testimonial-card, .contact-content');
    
    animatedElements.forEach(element => {
        if (!element.classList.contains('visible')) {
            element.classList.add('fade-in-up');
        }
    });
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.getAttribute('data-delay') || 0;
                
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Typewriter Effect
function initTypewriterEffect() {
    const heroTitle = document.getElementById('hero-title');
    if (!heroTitle) return;
    
    const text = 'ENIGMA';
    let index = 0;
    
    heroTitle.textContent = '';
    heroTitle.style.borderRight = '3px solid var(--color-primary)';
    
    function typeWriter() {
        if (index < text.length) {
            heroTitle.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 200);
        } else {
            setTimeout(() => {
                heroTitle.style.borderRight = 'none';
            }, 1000);
        }
    }
    
    setTimeout(typeWriter, 2000);
}

// Interactive Elements
function initInteractiveElements() {
    // Card hover effects
    const cards = document.querySelectorAll('.event-card, .testimonial-card, .contact-item, .feature-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Button ripple effects
    const buttons = document.querySelectorAll('.btn, .social-icon');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            createRippleEffect(e, this);
        });
    });
    
    // Social media links
    const socialLinks = document.querySelectorAll('.social-icon');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            showComingSoonModal();
        });
    });
}

// Create ripple effect
function createRippleEffect(event, element) {
    // Skip if modal close button
    if (element.classList.contains('modal-close-btn') || element.classList.contains('modal-close-x')) {
        return;
    }
    
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
        z-index: 10;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        if (ripple.parentNode) {
            ripple.remove();
        }
    }, 600);
    
    if (!document.querySelector('#ripple-animation')) {
        const style = document.createElement('style');
        style.id = 'ripple-animation';
        style.textContent = `
            @keyframes ripple {
                to {
                    transform: scale(4);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Coming Soon Modal
function showComingSoonModal() {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 999999;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    const content = document.createElement('div');
    content.style.cssText = `
        background: var(--color-surface);
        padding: 2rem;
        border-radius: 12px;
        max-width: 400px;
        width: 90%;
        margin: 1rem;
        text-align: center;
        transform: scale(0.8);
        transition: transform 0.3s ease;
    `;
    
    content.innerHTML = `
        <div style="width: 60px; height: 60px; background: var(--color-bg-5); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem;">
            <i class="fas fa-rocket" style="color: var(--color-primary); font-size: 1.5rem;"></i>
        </div>
        <h3 style="color: var(--color-primary); margin-bottom: 1rem;">Coming Soon!</h3>
        <p style="color: var(--color-text); margin-bottom: 1.5rem;">
            Our social media presence is launching soon. Stay tuned for updates!
        </p>
        <button class="btn btn--primary" onclick="this.closest('div').parentElement.remove(); document.body.style.overflow = '';">
            <span>Got it!</span>
        </button>
    `;
    
    modal.appendChild(content);
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    setTimeout(() => {
        modal.style.opacity = '1';
        content.style.transform = 'scale(1)';
    }, 10);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
            document.body.style.overflow = '';
        }
    });
    
    setTimeout(() => {
        if (modal.parentNode) {
            modal.remove();
            document.body.style.overflow = '';
        }
    }, 4000);
}

// Parallax Effects
function initParallaxEffects() {
    const heroShapes = document.querySelectorAll('.shape');
    const heroVideo = document.querySelector('.hero-video');
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        
        heroShapes.forEach((shape, index) => {
            const speed = 0.1 + (index * 0.05);
            const yPos = -(scrolled * speed);
            shape.style.transform = `translateY(${yPos}px)`;
        });
        
        if (heroVideo) {
            const videoSpeed = 0.05;
            const videoYPos = -(scrolled * videoSpeed);
            heroVideo.style.transform = `translateY(${videoYPos}px)`;
        }
        
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });
}

// Scroll Progress Indicator
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--color-primary) 0%, var(--color-teal-400) 100%);
        z-index: 9999;
        transition: width 0.25s ease;
    `;
    document.body.appendChild(progressBar);
    
    let ticking = false;
    
    function updateProgress() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.offsetHeight - window.innerHeight;
        const scrollPercent = Math.min((scrollTop / docHeight) * 100, 100);
        progressBar.style.width = scrollPercent + '%';
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateProgress);
            ticking = true;
        }
    });
}

// Event Handlers
function initEventHandlers() {
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeMobileMenu();
            
            const modals = document.querySelectorAll('.event-modal, [style*="position: fixed"]');
            modals.forEach(modal => {
                if (modal.style.zIndex >= 999999) {
                    modal.remove();
                    document.body.style.overflow = '';
                }
            });
        }
    });
    
    window.addEventListener('resize', function() {
        closeMobileMenu();
    });
    
    document.addEventListener('visibilitychange', function() {
        const heroVideo = document.querySelector('.hero-video');
        if (heroVideo) {
            if (document.visibilityState === 'visible') {
                heroVideo.play().catch(() => {});
            } else {
                heroVideo.pause();
            }
        }
    });
}

document.documentElement.style.scrollBehavior = 'smooth';

console.log('🚀 ENIGMA E-Cell website fully loaded and ready!');
console.log('💡 All interactive features should now be working properly!');
console.log('🎥 Video and logo enhancements integrated successfully!');