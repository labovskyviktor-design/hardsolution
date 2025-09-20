// Language System
class LanguageManager {
    constructor() {
        this.currentLang = localStorage.getItem('preferred-language') || 'sk';
        this.init();
    }
    
    init() {
        this.updateLanguage(this.currentLang);
        this.bindEvents();
    }
    
    bindEvents() {
        const langToggle = document.querySelector('.language-toggle');
        if (langToggle) {
            langToggle.addEventListener('click', () => {
                this.switchLanguage();
            });
        }
    }
    
    switchLanguage() {
        this.currentLang = this.currentLang === 'sk' ? 'en' : 'sk';
        localStorage.setItem('preferred-language', this.currentLang);
        this.updateLanguage(this.currentLang);
    }
    
    updateLanguage(lang) {
        // Update all elements with language data attributes
        const elements = document.querySelectorAll('[data-sk][data-en]');
        elements.forEach(el => {
            if (el.tagName === 'INPUT' && el.type === 'email') {
                el.placeholder = el.getAttribute(`data-${lang}-placeholder`);
            } else {
                el.textContent = el.getAttribute(`data-${lang}`);
            }
        });
        
        // Update language toggle visual state
        const langToggle = document.querySelector('.language-toggle');
        if (langToggle) {
            langToggle.setAttribute('data-current-lang', lang);
            
            const skSpan = langToggle.querySelector('.lang-sk');
            const enSpan = langToggle.querySelector('.lang-en');
            
            if (lang === 'sk') {
                skSpan?.classList.add('active');
                enSpan?.classList.remove('active');
            } else {
                skSpan?.classList.remove('active');
                enSpan?.classList.add('active');
            }
        }
        
        // Update footer language display
        const footerLang = document.querySelector('.language-selector p');
        if (footerLang) {
            footerLang.textContent = lang === 'sk' ? 'Jazyk: 🇸🇰 SK' : 'Language: 🇸🇰 SK';
        }
    }
}

// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    // Initialize language manager
    const languageManager = new LanguageManager();
    
    // Event card click handling
    const eventCards = document.querySelectorAll('.event-card');
    eventCards.forEach(card => {
        card.addEventListener('click', function() {
            const eventTitle = this.querySelector('h3').textContent;
            const eventDate = this.querySelector('.event-date').textContent;
            const eventVenue = this.querySelector('.event-venue').textContent;
            const currentLang = languageManager.currentLang;
            
            const messages = {
                sk: {
                    title: 'Informácie o evente',
                    message: `Event: ${eventTitle}\nDátum: ${eventDate}\nMiesto: ${eventVenue}\n\nTento event je už ukončený. Pre informácie o budúcich eventoch nás sleduj na sociálnych sieťach!`
                },
                en: {
                    title: 'Event Information',
                    message: `Event: ${eventTitle}\nDate: ${eventDate}\nVenue: ${eventVenue}\n\nThis event has already concluded. Follow us on social media for information about future events!`
                }
            };
            
            alert(messages[currentLang].message);
        });
        
        // Add tooltip effect
        card.setAttribute('title', languageManager.currentLang === 'sk' ? 'Klikni pre viac informácií' : 'Click for more information');
    });
    
    // Hero event cards scroll to main events section
    const heroEventCards = document.querySelectorAll('.hero-event-card[data-scroll-to]');
    heroEventCards.forEach(card => {
        card.addEventListener('click', function() {
            const targetId = this.getAttribute('data-scroll-to');
            const target = document.getElementById(targetId);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
        
        // Add tooltip effect
        card.setAttribute('title', languageManager.currentLang === 'sk' ? 'Klikni pre zobrazenie všetkých eventov' : 'Click to view all events');
    });
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close menu when clicking on nav links
        document.querySelectorAll('.nav-menu a').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Navbar background on scroll
    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            // Simulate form submission
            const button = this.querySelector('button');
            const currentLang = languageManager.currentLang;
            
            const texts = {
                sk: {
                    joining: 'PRIHLASOVANIE...',
                    joined: 'PRIHLÁSENÝ!'
                },
                en: {
                    joining: 'JOINING...',
                    joined: 'JOINED!'
                }
            };
            
            const originalText = button.getAttribute(`data-${currentLang}`);
            
            button.textContent = texts[currentLang].joining;
            button.disabled = true;
            
            setTimeout(() => {
                button.textContent = texts[currentLang].joined;
                setTimeout(() => {
                    button.textContent = originalText;
                    button.disabled = false;
                    this.reset();
                }, 2000);
            }, 1000);
            
            console.log('Newsletter signup:', email);
        });
    }
    
    // Add loading animation delay to elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = '0s';
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    document.querySelectorAll('.event-card, .merch-item, .gallery-item').forEach(el => {
        observer.observe(el);
    });
    
    // Placeholder image handling for missing images
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('error', function() {
            this.style.background = 'linear-gradient(45deg, #1a1a1a, #333)';
            this.style.display = 'flex';
            this.style.alignItems = 'center';
            this.style.justifyContent = 'center';
            this.style.color = '#666';
            this.style.fontSize = '14px';
            this.alt = 'Image placeholder';
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjMUExQTFBIi8+CjxwYXRoIGQ9Ik03MCA3MEgxMzBWMTMwSDcwVjcwWiIgZmlsbD0iIzMzMzMzMyIvPgo8L3N2Zz4K';
        });
    });
    
    // DJ Carousel functionality
    const djCarousel = {
        currentSlide: 0,
        totalSlides: 5,
        track: document.querySelector('.dj-carousel-track'),
        dots: document.querySelectorAll('.carousel-dot'),
        prevBtn: document.querySelector('.carousel-prev'),
        nextBtn: document.querySelector('.carousel-next'),
        
        init() {
            if (!this.track) return;
            
            // Bind events
            this.prevBtn?.addEventListener('click', () => this.goToSlide(this.currentSlide - 1));
            this.nextBtn?.addEventListener('click', () => this.goToSlide(this.currentSlide + 1));
            
            this.dots.forEach((dot, index) => {
                dot.addEventListener('click', () => this.goToSlide(index));
            });
            
            // Auto-slide every 5 seconds
            setInterval(() => {
                this.goToSlide(this.currentSlide + 1);
            }, 5000);
        },
        
        goToSlide(slideIndex) {
            // Wrap around
            if (slideIndex >= this.totalSlides) {
                slideIndex = 0;
            } else if (slideIndex < 0) {
                slideIndex = this.totalSlides - 1;
            }
            
            this.currentSlide = slideIndex;
            
            // Move track
            const translateX = -slideIndex * 100;
            this.track.style.transform = `translateX(${translateX}%)`;
            
            // Update dots
            this.dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === slideIndex);
            });
        }
    };
    
    // Initialize carousel
    djCarousel.init();
    
    // DJ Booking button handlers
    document.querySelectorAll('.dj-book-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const djCard = this.closest('.dj-card');
            const djName = djCard.querySelector('.dj-name').textContent;
            const currentLang = languageManager.currentLang;
            
            const messages = {
                sk: {
                    title: 'Booking Request',
                    message: `Chcete zabookovať ${djName}?\n\nKontaktujte nás na:\nEmail: booking@hardsolution.sk\nInstagram: @hard.solution`
                },
                en: {
                    title: 'Booking Request', 
                    message: `Want to book ${djName}?\n\nContact us at:\nEmail: booking@hardsolution.sk\nInstagram: @hard.solution`
                }
            };
            
            alert(messages[currentLang].message);
        });
    });
    
    // Hero video handling
    const heroVideo = document.querySelector('#hero-video-debug');
    
    if (heroVideo) {
        // Try to play video when ready
        heroVideo.addEventListener('canplay', () => {
            heroVideo.play().catch(error => {
                // If autoplay fails, add click to play button
                const heroSection = document.querySelector('.hero');
                if (heroSection && !heroSection.querySelector('.play-button')) {
                    const playButton = document.createElement('div');
                    playButton.className = 'play-button';
                    playButton.innerHTML = '▶ PLAY VIDEO';
                    playButton.style.cssText = `
                        position: absolute;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                        background: var(--accent-primary);
                        color: white;
                        padding: 1rem 2rem;
                        border-radius: 8px;
                        cursor: pointer;
                        z-index: 10;
                        font-size: 1.1rem;
                        font-weight: bold;
                        text-transform: uppercase;
                        letter-spacing: 1px;
                        transition: all 0.3s ease;
                        box-shadow: 0 4px 15px rgba(255, 0, 102, 0.3);
                    `;
                    
                    playButton.addEventListener('mouseover', () => {
                        playButton.style.background = 'var(--accent-secondary)';
                        playButton.style.transform = 'translate(-50%, -50%) scale(1.05)';
                    });
                    
                    playButton.addEventListener('mouseout', () => {
                        playButton.style.background = 'var(--accent-primary)';
                        playButton.style.transform = 'translate(-50%, -50%) scale(1)';
                    });
                    
                    playButton.addEventListener('click', () => {
                        heroVideo.play().then(() => {
                            playButton.remove();
                        }).catch(e => {
                            console.error('Failed to play video:', e);
                        });
                    });
                    
                    heroSection.appendChild(playButton);
                }
            });
        });
    }
});

// Add mobile-specific CSS for navigation
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            left: -100%;
            top: 70px;
            flex-direction: column;
            background-color: var(--bg-primary);
            width: 100%;
            text-align: center;
            transition: 0.3s;
            box-shadow: 0 10px 27px rgba(0, 0, 0, 0.05);
            border-top: 1px solid var(--border-color);
            padding: 2rem 0;
            gap: 1rem;
        }
        
        .nav-menu.active {
            left: 0;
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(1) {
            transform: translateY(8px) rotate(45deg);
        }
        
        .hamburger.active span:nth-child(3) {
            transform: translateY(-8px) rotate(-45deg);
        }
        
        .header.scrolled {
            background: rgba(10, 10, 10, 0.95);
            backdrop-filter: blur(10px);
        }
    }
`;
document.head.appendChild(style);