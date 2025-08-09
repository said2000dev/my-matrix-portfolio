// Matrix Rain Animation
class MatrixRain {
    constructor() {
        this.canvas = document.getElementById('matrix-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.characters = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        this.fontSize = 14;
        this.columns = 0;
        this.drops = [];
        this.animationId = null;
        
        this.init();
        this.setupEventListeners();
    }
    
    init() {
        this.resizeCanvas();
        this.initializeDrops();
        this.animate();
    }
    
    resizeCanvas() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.columns = Math.floor(this.canvas.width / this.fontSize);
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    
    initializeDrops() {
        this.drops = [];
        for (let i = 0; i < this.columns; i++) {
            this.drops[i] = Math.random() * -100;
        }
    }
    
    animate() {
        // Create trailing effect
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = '#00ff00';
        this.ctx.font = `${this.fontSize}px monospace`;
        
        for (let i = 0; i < this.drops.length; i++) {
            const text = this.characters.charAt(Math.floor(Math.random() * this.characters.length));
            const x = i * this.fontSize;
            const y = this.drops[i] * this.fontSize;
            
            // Add glow effect
            this.ctx.shadowColor = '#00ff00';
            this.ctx.shadowBlur = 10;
            this.ctx.fillText(text, x, y);
            this.ctx.shadowBlur = 0;
            
            // Reset drop when it goes off screen or randomly
            if (y > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = 0;
            }
            
            this.drops[i]++;
        }
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    setupEventListeners() {
        window.addEventListener('resize', () => {
            this.resizeCanvas();
            this.initializeDrops();
        });
    }
    
    pause() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }
    
    resume() {
        if (!this.animationId) {
            this.animate();
        }
    }
}

// Navigation Functionality
class Navigation {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.mobileToggle = document.querySelector('.mobile-menu-toggle');
        this.navLinks = document.querySelector('.nav-links');
        this.navLinksItems = document.querySelectorAll('.nav-links a');
        
        this.init();
    }
    
    init() {
        this.setupScrollEffect();
        this.setupMobileMenu();
        this.setupSmoothScrolling();
    }
    
    setupScrollEffect() {
        let lastScrollTop = 0;
        
        window.addEventListener('scroll', () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Add/remove background opacity based on scroll
            if (scrollTop > 50) {
                this.navbar.style.background = 'rgba(0, 0, 0, 0.95)';
            } else {
                this.navbar.style.background = 'rgba(0, 0, 0, 0.9)';
            }
            
            lastScrollTop = scrollTop;
        });
    }
    
    setupMobileMenu() {
        this.mobileToggle.addEventListener('click', () => {
            this.navLinks.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = this.mobileToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                span.style.transform = this.navLinks.classList.contains('active') 
                    ? `rotate(${index === 1 ? 0 : index === 0 ? 45 : -45}deg) translateY(${index === 1 ? 0 : index === 0 ? 7 : -7}px)`
                    : 'none';
            });
        });
        
        // Close mobile menu when clicking on a link
        this.navLinksItems.forEach(link => {
            link.addEventListener('click', () => {
                this.navLinks.classList.remove('active');
                const spans = this.mobileToggle.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = 'none';
                });
            });
        });
    }
    
    setupSmoothScrolling() {
        this.navLinksItems.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                if (targetId.startsWith('#')) {
                    const targetElement = document.querySelector(targetId);
                    if (targetElement) {
                        const offsetTop = targetElement.offsetTop - 80;
                        window.scrollTo({
                            top: offsetTop,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }
}

// Skills Animations
class SkillsAnimations {
    constructor() {
        this.skillItems = document.querySelectorAll('.skill-item');
        this.skillStacks = document.querySelectorAll('.skill-stack');
        this.init();
    }
    
    init() {
        this.setupSkillAnimations();
        this.setupStackAnimations();
        this.setupSkillCounter();
        this.setupProgressBars();
    }
    
    setupSkillAnimations() {
        this.skillItems.forEach((skill, index) => {
            // Add staggered entrance animation
            skill.style.animationDelay = `${index * 0.1}s`;
            
            // Add hover sound effect simulation
            skill.addEventListener('mouseenter', () => {
                this.createSkillParticles(skill);
                this.addPulseEffect(skill);
            });
            
            skill.addEventListener('mouseleave', () => {
                this.removePulseEffect(skill);
            });
            
            // Add click effect
            skill.addEventListener('click', () => {
                this.skillClickEffect(skill);
            });
        });
    }
    
    setupStackAnimations() {
        this.skillStacks.forEach((stack, index) => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add('stack-animate-in');
                            this.animateSkillsInStack(entry.target);
                        }, index * 200);
                        observer.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.2 });
            
            observer.observe(stack);
        });
    }
    
    animateSkillsInStack(stack) {
        const skills = stack.querySelectorAll('.skill-item');
        skills.forEach((skill, index) => {
            setTimeout(() => {
                skill.classList.add('skill-reveal');
            }, index * 100);
        });
    }
    
    createSkillParticles(skill) {
        const rect = skill.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        for (let i = 0; i < 6; i++) {
            const particle = document.createElement('div');
            particle.className = 'skill-particle';
            particle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: #00ffff;
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${centerX}px;
                top: ${centerY}px;
                box-shadow: 0 0 6px #00ffff;
            `;
            
            document.body.appendChild(particle);
            
            const angle = (i / 6) * Math.PI * 2;
            const distance = 50 + Math.random() * 30;
            const endX = centerX + Math.cos(angle) * distance;
            const endY = centerY + Math.sin(angle) * distance;
            
            particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(0)`, opacity: 0 }
            ], {
                duration: 800,
                easing: 'ease-out'
            }).onfinish = () => {
                document.body.removeChild(particle);
            };
        }
    }
    
    addPulseEffect(skill) {
        const icon = skill.querySelector('i');
        if (icon) {
            icon.style.animation = 'skillPulse 0.6s ease-in-out infinite alternate';
        }
    }
    
    removePulseEffect(skill) {
        const icon = skill.querySelector('i');
        if (icon) {
            icon.style.animation = '';
        }
    }
    
    skillClickEffect(skill) {
        skill.style.transform = 'scale(0.95)';
        setTimeout(() => {
            skill.style.transform = '';
        }, 150);
        
        // Create ripple effect
        const ripple = document.createElement('div');
        ripple.className = 'skill-ripple';
        skill.appendChild(ripple);
        
        setTimeout(() => {
            skill.removeChild(ripple);
        }, 600);
    }
    
    setupSkillCounter() {
        const skillsSection = document.querySelector('.skills');
        let counted = false;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !counted) {
                    counted = true;
                    this.animateSkillCount();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });
        
        if (skillsSection) {
            observer.observe(skillsSection);
        }
    }
    
    animateSkillCount() {
        const totalSkills = this.skillItems.length;
        const counterElement = document.createElement('div');
        counterElement.className = 'skills-counter';
        counterElement.innerHTML = `
            <div style="position: fixed; top: 50%; right: 30px; transform: translateY(-50%); 
                        background: rgba(0, 0, 0, 0.8); padding: 20px; border-radius: 10px; 
                        border: 1px solid #00ffff; z-index: 999; color: #ffffff; text-align: center;
                        box-shadow: 0 0 20px rgba(0, 255, 255, 0.3);">
                <div style="font-size: 0.9rem; margin-bottom: 5px;">Skills Mastered</div>
                <div style="font-size: 2rem; color: #00ffff; font-weight: bold;" id="skill-counter">0</div>
            </div>
        `;
        
        document.body.appendChild(counterElement);
        
        const counter = document.getElementById('skill-counter');
        let current = 0;
        
        const interval = setInterval(() => {
            current++;
            counter.textContent = current;
            
            if (current >= totalSkills) {
                clearInterval(interval);
                setTimeout(() => {
                    counterElement.style.opacity = '0';
                    setTimeout(() => {
                        document.body.removeChild(counterElement);
                    }, 500);
                }, 2000);
            }
        }, 50);
    }
    
    setupProgressBars() {
        // Add skill progress bars on hover
        this.skillItems.forEach(skill => {
            skill.addEventListener('mouseenter', () => {
                if (!skill.querySelector('.skill-progress')) {
                    const progress = document.createElement('div');
                    progress.className = 'skill-progress';
                    progress.innerHTML = `
                        <div class="progress-bar">
                            <div class="progress-fill"></div>
                        </div>
                        <div class="progress-text">${Math.floor(Math.random() * 30) + 70}%</div>
                    `;
                    skill.appendChild(progress);
                    
                    // Animate progress bar
                    setTimeout(() => {
                        const fill = progress.querySelector('.progress-fill');
                        const percentage = progress.querySelector('.progress-text').textContent;
                        fill.style.width = percentage;
                    }, 100);
                }
            });
            
            skill.addEventListener('mouseleave', () => {
                const progress = skill.querySelector('.skill-progress');
                if (progress) {
                    progress.style.opacity = '0';
                    setTimeout(() => {
                        if (skill.contains(progress)) {
                            skill.removeChild(progress);
                        }
                    }, 300);
                }
            });
        });
    }
}

// Scroll Animations
class ScrollAnimations {
    constructor() {
        this.animatedElements = [];
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.addAnimationClasses();
    }
    
    setupIntersectionObserver() {
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    this.observer.unobserve(entry.target);
                }
            });
        }, options);
        
        // Observe elements
        const elementsToAnimate = document.querySelectorAll(
            '.section-title, .about-text, .education-item, .certificate-item, .project-card, .contact-icon'
        );
        
        elementsToAnimate.forEach(el => {
            el.classList.add('animate-element');
            this.observer.observe(el);
        });
    }
    
    addAnimationClasses() {
        const style = document.createElement('style');
        style.textContent = `
            .animate-element {
                opacity: 0;
                transform: translateY(50px);
                transition: all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            }
            
            .animate-in {
                opacity: 1;
                transform: translateY(0);
            }
            
            .certificate-item.animate-in,
            .project-card.animate-in {
                animation: slideInUp 0.8s ease forwards;
            }
            
            @keyframes slideInUp {
                from {
                    opacity: 0;
                    transform: translateY(50px) scale(0.9);
                }
                to {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Particle Effects
class ParticleSystem {
    constructor() {
        this.particles = [];
        this.maxParticles = 50;
        this.canvas = null;
        this.ctx = null;
        this.init();
    }
    
    init() {
        this.createCanvas();
        this.generateParticles();
        this.animate();
    }
    
    createCanvas() {
        this.canvas = document.createElement('canvas');
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '-2';
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        
        this.ctx = this.canvas.getContext('2d');
        document.body.appendChild(this.canvas);
        
        window.addEventListener('resize', () => {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
        });
    }
    
    generateParticles() {
        for (let i = 0; i < this.maxParticles; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 2 + 1,
                speedX: (Math.random() - 0.5) * 0.5,
                speedY: (Math.random() - 0.5) * 0.5,
                opacity: Math.random() * 0.5 + 0.2
            });
        }
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            
            // Wrap particles around screen
            if (particle.x > this.canvas.width) particle.x = 0;
            if (particle.x < 0) particle.x = this.canvas.width;
            if (particle.y > this.canvas.height) particle.y = 0;
            if (particle.y < 0) particle.y = this.canvas.height;
            
            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(0, 255, 0, ${particle.opacity})`;
            this.ctx.fill();
            
            // Draw connections between nearby particles
            this.particles.forEach(otherParticle => {
                const distance = Math.sqrt(
                    Math.pow(particle.x - otherParticle.x, 2) + 
                    Math.pow(particle.y - otherParticle.y, 2)
                );
                
                if (distance < 100) {
                    this.ctx.beginPath();
                    this.ctx.moveTo(particle.x, particle.y);
                    this.ctx.lineTo(otherParticle.x, otherParticle.y);
                    this.ctx.strokeStyle = `rgba(0, 255, 0, ${0.1 * (100 - distance) / 100})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.stroke();
                }
            });
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Utility Functions
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const offsetTop = element.offsetTop - 80;
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

function scrollToContact() {
    scrollToSection('contact');
}

// Typewriter Effect
class TypeWriter {
    constructor(element, words, wait = 3000) {
        this.element = element;
        this.words = words;
        this.text = '';
        this.wordIndex = 0;
        this.wait = parseInt(wait, 10);
        this.type();
        this.isDeleting = false;
    }
    
    type() {
        const current = this.wordIndex % this.words.length;
        const fullText = this.words[current];
        
        if (this.isDeleting) {
            this.text = fullText.substring(0, this.text.length - 1);
        } else {
            this.text = fullText.substring(0, this.text.length + 1);
        }
        
        this.element.innerHTML = `<span class="txt">${this.text}</span>`;
        
        let typeSpeed = 100;
        
        if (this.isDeleting) {
            typeSpeed /= 2;
        }
        
        if (!this.isDeleting && this.text === fullText) {
            typeSpeed = this.wait;
            this.isDeleting = true;
        } else if (this.isDeleting && this.text === '') {
            this.isDeleting = false;
            this.wordIndex++;
            typeSpeed = 500;
        }
        
        setTimeout(() => this.type(), typeSpeed);
    }
}

// Performance Monitor
class PerformanceMonitor {
    constructor() {
        this.fps = 0;
        this.lastTime = performance.now();
        this.frameCount = 0;
        this.monitor();
    }
    
    monitor() {
        const now = performance.now();
        this.frameCount++;
        
        if (now >= this.lastTime + 1000) {
            this.fps = Math.round((this.frameCount * 1000) / (now - this.lastTime));
            this.frameCount = 0;
            this.lastTime = now;
            
            // Adjust animation quality based on performance
            if (this.fps < 30) {
                document.body.classList.add('low-performance');
            } else {
                document.body.classList.remove('low-performance');
            }
        }
        
        requestAnimationFrame(() => this.monitor());
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Matrix Rain
    const matrixRain = new MatrixRain();
    
    // Initialize Navigation
    const navigation = new Navigation();
    
    // Initialize Scroll Animations
    const scrollAnimations = new ScrollAnimations();
    
    // Initialize Skills Animations
    const skillsAnimations = new SkillsAnimations();
    
    // Initialize Particle System (optional, for extra effect)
    // Uncomment the next line if you want particles in addition to Matrix rain
    // const particleSystem = new ParticleSystem();
    
    // Initialize Performance Monitor
    const performanceMonitor = new PerformanceMonitor();
    
    // Add typewriter effect to hero title if desired
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const words = ['Welcome to the Matrix', 'Code is Poetry', 'Build the Future'];
        // Uncomment next line for typewriter effect
        // new TypeWriter(heroTitle, words, 2000);
    }
    
    // Add loading screen
    const loadingScreen = document.createElement('div');
    loadingScreen.innerHTML = `
        <div style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; 
                    background: #000; z-index: 9999; display: flex; align-items: center; 
                    justify-content: center; flex-direction: column;">
            <div style="color: #00ff00; font-size: 2rem; margin-bottom: 20px;">
                Loading Matrix...
            </div>
            <div style="width: 200px; height: 4px; background: #003300; border-radius: 2px; overflow: hidden;">
                <div style="width: 0%; height: 100%; background: linear-gradient(90deg, #00ff00, #00ffff); 
                           border-radius: 2px; animation: loading 2s ease-in-out forwards;"></div>
            </div>
        </div>
        <style>
            @keyframes loading {
                to { width: 100%; }
            }
        </style>
    `;
    document.body.appendChild(loadingScreen);
    
    // Remove loading screen after 2 seconds
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        loadingScreen.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            document.body.removeChild(loadingScreen);
        }, 500);
    }, 2000);
    
    // Add console easter egg
    console.log(`
    ╔══════════════════════════════════════════════════════════════╗
    ║                                                              ║
    ║   Welcome to the Matrix Portfolio                            ║
    ║   Built with HTML, CSS, and JavaScript                      ║
    ║   Matrix rain animation running...                          ║
    ║                                                              ║
    ║   Contact: your-email@example.com                           ║
    ║                                                              ║
    ╚══════════════════════════════════════════════════════════════╝
    `);
    
    // Pause animations when tab is not visible (performance optimization)
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            matrixRain.pause();
        } else {
            matrixRain.resume();
        }
    });
});

// Add some interactive effects for better UX
document.addEventListener('mousemove', (e) => {
    // Create cursor trail effect
    const trail = document.createElement('div');
    trail.style.position = 'fixed';
    trail.style.left = e.clientX + 'px';
    trail.style.top = e.clientY + 'px';
    trail.style.width = '4px';
    trail.style.height = '4px';
    trail.style.background = '#00ff00';
    trail.style.borderRadius = '50%';
    trail.style.pointerEvents = 'none';
    trail.style.zIndex = '9999';
    trail.style.opacity = '0.7';
    trail.style.transition = 'all 0.3s ease';
    
    document.body.appendChild(trail);
    
    setTimeout(() => {
        trail.style.opacity = '0';
        trail.style.transform = 'scale(0)';
        setTimeout(() => {
            document.body.removeChild(trail);
        }, 300);
    }, 100);
});