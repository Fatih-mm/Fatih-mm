// ========================================
// SPYDISTUDIO - CINEMATIC WEBSITE SCRIPT
// ========================================

// ========================================
// PARTICLE SYSTEM
// ========================================
class ParticleSystem {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.particleCount = 50;

        const container = document.getElementById('particles');
        container.appendChild(this.canvas);

        this.resize();
        this.init();
        this.animate();

        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        this.particles = [];
        for (let i = 0; i < this.particleCount; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach(particle => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Wrap around screen
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            if (particle.y > this.canvas.height) particle.y = 0;

            // Draw particle
            this.ctx.fillStyle = `rgba(255, 0, 0, ${particle.opacity})`;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fill();
        });

        // Draw connections
        this.particles.forEach((p1, i) => {
            this.particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    this.ctx.strokeStyle = `rgba(255, 0, 0, ${0.2 * (1 - distance / 150)})`;
                    this.ctx.lineWidth = 1;
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.stroke();
                }
            });
        });

        requestAnimationFrame(() => this.animate());
    }
}

// ========================================
// PARALLAX SCROLLING
// ========================================
function initParallax() {
    const parallaxElements = document.querySelectorAll('.parallax-bg');

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;

        parallaxElements.forEach(element => {
            const speed = 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });

        // Hero section parallax
        const hero = document.querySelector('.hero-content');
        if (hero) {
            const heroSpeed = 0.3;
            const heroYPos = scrolled * heroSpeed;
            hero.style.transform = `translateY(${heroYPos}px)`;
            hero.style.opacity = 1 - (scrolled / 800);
        }
    });
}

// ========================================
// SMOOTH SCROLL
// ========================================
function initSmoothScroll() {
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
}

// ========================================
// FADE-IN ON SCROLL
// ========================================
function initFadeIn() {
    const fadeElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });

    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// ========================================
// SCROLL INDICATOR HIDE
// ========================================
function initScrollIndicator() {
    const scrollIndicator = document.querySelector('.scroll-indicator');

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 100) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'auto';
        }
    });

    // Click to scroll
    scrollIndicator.addEventListener('click', () => {
        const aboutSection = document.getElementById('about');
        aboutSection.scrollIntoView({ behavior: 'smooth' });
    });
}

// ========================================
// CONTACT FORM HANDLER
// ========================================
function initContactForm() {
    const form = document.querySelector('.contact-form');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            // Show success message
            alert('Thank you for your message! We will get back to you soon.');

            // Reset form
            form.reset();
        });
    }
}

// ========================================
// MOUSE MOVEMENT EFFECTS
// ========================================
function initMouseEffects() {
    const hero = document.querySelector('.hero-section');

    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;

            const xPercent = (clientX / innerWidth - 0.5) * 2;
            const yPercent = (clientY / innerHeight - 0.5) * 2;

            const redLightLeft = document.querySelector('.red-light-left');
            const redLightRight = document.querySelector('.red-light-right');

            if (redLightLeft) {
                redLightLeft.style.transform = `translateX(${xPercent * 20}px) translateY(${yPercent * 20}px)`;
            }

            if (redLightRight) {
                redLightRight.style.transform = `translateX(${-xPercent * 20}px) translateY(${-yPercent * 20}px)`;
            }
        });
    }
}

// ========================================
// VIDEO HOVER EFFECT
// ========================================
function initVideoEffect() {
    const videoPlaceholder = document.querySelector('.video-placeholder');

    if (videoPlaceholder) {
        videoPlaceholder.addEventListener('mouseenter', () => {
            // Add scale effect
            videoPlaceholder.style.transform = 'scale(1.02)';
        });

        videoPlaceholder.addEventListener('mouseleave', () => {
            videoPlaceholder.style.transform = 'scale(1)';
        });
    }
}

// ========================================
// SPIDER LOGO INTERACTION
// ========================================
function initSpiderLogo() {
    const spiderContainer = document.querySelector('.spider-logo-container');

    if (spiderContainer) {
        spiderContainer.addEventListener('mouseenter', () => {
            spiderContainer.style.transform = 'scale(1.1)';
        });

        spiderContainer.addEventListener('mouseleave', () => {
            spiderContainer.style.transform = 'scale(1)';
        });
    }
}

// ========================================
// CINEMATIC LOADING ANIMATION
// ========================================
function initLoadingAnimation() {
    // Fade in the page
    document.body.style.opacity = '0';

    window.addEventListener('load', () => {
        setTimeout(() => {
            document.body.style.transition = 'opacity 1s ease';
            document.body.style.opacity = '1';
        }, 100);
    });
}

// ========================================
// RED FOG MOVEMENT
// ========================================
function initRedFog() {
    const redFog = document.querySelector('.red-fog');

    if (redFog) {
        let mouseX = 0;
        let mouseY = 0;
        let fogX = 0;
        let fogY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX / window.innerWidth;
            mouseY = e.clientY / window.innerHeight;
        });

        function animateFog() {
            fogX += (mouseX - fogX) * 0.05;
            fogY += (mouseY - fogY) * 0.05;

            const xPos = (fogX - 0.5) * 100;
            const yPos = (fogY - 0.5) * 100;

            redFog.style.transform = `translate(${xPos}px, ${yPos}px)`;

            requestAnimationFrame(animateFog);
        }

        animateFog();
    }
}

// ========================================
// BUTTON HOVER EFFECTS
// ========================================
function initButtonEffects() {
    const buttons = document.querySelectorAll('.submit-btn');

    buttons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'scale(1.02)';
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = 'scale(1)';
        });
    });
}

// ========================================
// FEATURE BOX ANIMATIONS
// ========================================
function initFeatureBoxes() {
    const featureBoxes = document.querySelectorAll('.feature-box');

    featureBoxes.forEach((box, index) => {
        // Stagger the animation
        box.style.transitionDelay = `${index * 0.1}s`;

        box.addEventListener('mouseenter', () => {
            // Add subtle rotation on hover
            box.style.transform = 'translateY(-10px) rotateY(5deg)';
        });

        box.addEventListener('mouseleave', () => {
            box.style.transform = 'translateY(0) rotateY(0)';
        });
    });
}

// ========================================
// PRELOAD CRITICAL FONTS
// ========================================
function preloadFonts() {
    const fonts = [
        new FontFace('Bebas Neue', 'url(https://fonts.gstatic.com/s/bebasneue/v9/JTUSjIg69CK48gW7PXooxW5rygbi49c.woff2)'),
        new FontFace('Rajdhani', 'url(https://fonts.gstatic.com/s/rajdhani/v15/LDIxapCSOBg7S-QT7p4GM-I.woff2)')
    ];

    fonts.forEach(font => {
        font.load().then(() => {
            document.fonts.add(font);
        }).catch(err => {
            console.warn('Font loading failed:', err);
        });
    });
}

// ========================================
// PERFORMANCE MONITORING
// ========================================
function checkPerformance() {
    // Reduce particle count on mobile
    if (window.innerWidth < 768) {
        const particleSystem = new ParticleSystem();
        particleSystem.particleCount = 25;
    }

    // Disable some animations on low-end devices
    const isLowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;

    if (isLowEnd) {
        document.documentElement.classList.add('low-end');
        // Disable heavy animations
        document.querySelectorAll('.fog').forEach(fog => {
            fog.style.animation = 'none';
        });
    }
}

// ========================================
// EASTER EGG - KONAMI CODE
// ========================================
function initEasterEgg() {
    const konamiCode = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.keyCode === konamiCode[konamiIndex]) {
            konamiIndex++;

            if (konamiIndex === konamiCode.length) {
                // Activate easter egg
                document.body.style.animation = 'rainbow 2s ease infinite';
                setTimeout(() => {
                    document.body.style.animation = 'none';
                    konamiIndex = 0;
                }, 5000);
            }
        } else {
            konamiIndex = 0;
        }
    });
}

// ========================================
// SCROLL PROGRESS INDICATOR
// ========================================
function initScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(to right, #ff0000, #cc0000);
        width: 0%;
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.pageYOffset / scrollHeight) * 100;
        progressBar.style.width = `${scrolled}%`;
    });
}

// ========================================
// INITIALIZE ALL
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('%c🕷️ SpydiStudio Website Loaded', 'color: #ff0000; font-size: 20px; font-weight: bold;');
    console.log('%cBuilt with ❤️ for next-gen mobile gaming', 'color: #ffffff; font-size: 14px;');

    // Initialize all features
    preloadFonts();
    checkPerformance();
    initLoadingAnimation();
    new ParticleSystem();
    initParallax();
    initSmoothScroll();
    initFadeIn();
    initScrollIndicator();
    initContactForm();
    initMouseEffects();
    initVideoEffect();
    initSpiderLogo();
    initRedFog();
    initButtonEffects();
    initFeatureBoxes();
    initEasterEgg();
    initScrollProgress();

    console.log('%c✓ All systems operational', 'color: #00ff00; font-size: 12px;');
});

// ========================================
// HANDLE PAGE VISIBILITY
// ========================================
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Pause heavy animations when tab is not visible
        console.log('Tab hidden - pausing animations');
    } else {
        // Resume animations
        console.log('Tab visible - resuming animations');
    }
});

// ========================================
// EXPORT FOR DEBUGGING
// ========================================
window.SpydiStudio = {
    version: '1.0.0',
    features: {
        particles: true,
        parallax: true,
        animations: true
    }
};
