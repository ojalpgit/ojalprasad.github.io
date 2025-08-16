// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const themeText = themeToggle.querySelector('.theme-text');

// Check for saved theme preference or default to dark theme
const savedTheme = localStorage.getItem('theme') || 'dark';
body.className = savedTheme === 'light' ? 'light-theme' : 'dark-theme';
themeText.textContent = savedTheme === 'light' ? 'dark' : 'light';

themeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        themeText.textContent = 'dark';
        localStorage.setItem('theme', 'light');
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        themeText.textContent = 'light';
        localStorage.setItem('theme', 'dark');
    }
    
    // Force re-render of all elements to ensure smooth transition
    forceThemeUpdate();
});

// Function to force theme update on all elements
function forceThemeUpdate() {
    // Trigger a small scroll to force re-render
    const currentScroll = window.pageYOffset;
    window.scrollTo(0, currentScroll + 1);
    setTimeout(() => {
        window.scrollTo(0, currentScroll);
    }, 10);
    
    // Force reflow on all major elements
    const elements = document.querySelectorAll('.navbar, .hero-content, .section, .project-card, .skills-category, .education-content, .experience-item, .contact-content');
    elements.forEach(el => {
        el.style.display = 'none';
        el.offsetHeight; // Force reflow
        el.style.display = '';
    });
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Update active state immediately for contact link
            if (targetId === '#contact') {
                // Remove active class from all nav links
                document.querySelectorAll('.nav-link').forEach(navLink => navLink.classList.remove('active'));
                // Add active class to contact link
                link.classList.add('active');
            }
        }
    });
});

// Active Section Highlighting
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveSection() {
    const scrollPosition = window.scrollY + 100; // Offset for navbar
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    sections.forEach((section, index) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionBottom = sectionTop + sectionHeight;

        // Special handling for the last section (contact)
        const isLastSection = index === sections.length - 1;
        const isAtBottom = scrollPosition + windowHeight >= documentHeight - 50;

        if (isLastSection && isAtBottom) {
            // Remove active class from all nav links
            navLinks.forEach(link => link.classList.remove('active'));
            // Add active class to the last nav link (contact)
            navLinks[index]?.classList.add('active');
        } else if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            // Remove active class from all nav links
            navLinks.forEach(link => link.classList.remove('active'));
            // Add active class to corresponding nav link
            navLinks[index]?.classList.add('active');
        }
    });
}

// Scroll Animation for Elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Observe all sections and cards for animation
document.querySelectorAll('.section, .project-card, .skills-category, .education-item, .experience-item').forEach(el => {
    observer.observe(el);
});

// Update active section on scroll
window.addEventListener('scroll', updateActiveSection);

// Initialize active section on page load
document.addEventListener('DOMContentLoaded', () => {
    updateActiveSection();
    
    // Add fade-in animation to hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.classList.add('fade-in');
    }
});

// Typing Effect for Hero Title (Optional Enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Uncomment the following lines to enable typing effect
// const heroTitle = document.querySelector('.hero-title');
// if (heroTitle) {
//     const originalText = heroTitle.textContent;
//     typeWriter(heroTitle, originalText, 150);
// }

// Parallax Effect for Grid Background (Optional Enhancement)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('body::before');
    
    // This would require additional CSS modifications for a true parallax effect
    // For now, we'll keep the grid background fixed as specified
});

// Mobile Navigation Toggle (for smaller screens)
function createMobileNav() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelector('.nav-links');
    
    // Create hamburger menu for mobile
    const hamburger = document.createElement('button');
    hamburger.className = 'hamburger';
    hamburger.innerHTML = '<span></span><span></span><span></span>';
    hamburger.style.display = 'none';
    
    // Add hamburger to navbar
    navbar.querySelector('.nav-container').appendChild(hamburger);
    
    // Toggle mobile menu
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
    
    // Show/hide hamburger based on screen size
    function toggleHamburger() {
        if (window.innerWidth <= 768) {
            hamburger.style.display = 'block';
            navLinks.style.display = 'none';
        } else {
            hamburger.style.display = 'none';
            navLinks.style.display = 'flex';
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
    
    window.addEventListener('resize', toggleHamburger);
    toggleHamburger(); // Initial call
}

// Initialize mobile navigation
document.addEventListener('DOMContentLoaded', createMobileNav);

// Add CSS for mobile navigation
const mobileNavCSS = `
    @media (max-width: 768px) {
        .hamburger {
            display: flex;
            flex-direction: column;
            background: none;
            border: none;
            cursor: pointer;
            padding: 0.5rem;
            gap: 4px;
        }
        
        .hamburger span {
            width: 25px;
            height: 3px;
            background: var(--text-secondary);
            transition: all 0.3s ease;
        }
        
        .hamburger.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .hamburger.active span:nth-child(2) {
            opacity: 0;
        }
        
        .hamburger.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
        
        .nav-links {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: var(--nav-bg);
            flex-direction: column;
            padding: 1rem;
            border-top: 1px solid var(--border);
            transform: translateY(-100%);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
        }
        
        .nav-links.active {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
        }
    }
`;

// Inject mobile navigation CSS
const style = document.createElement('style');
style.textContent = mobileNavCSS;
document.head.appendChild(style);

// Interactive Elements
function addInteractiveElements() {
    // Add click effects to hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        heroTitle.addEventListener('click', () => {
            heroTitle.style.animation = 'pulse 0.5s ease-in-out';
            setTimeout(() => {
                heroTitle.style.animation = 'gradientShift 4s ease infinite';
            }, 500);
        });
    }

    // Add interactive effects to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = `translateY(-5px) scale(1.02) rotateY(${Math.random() * 2 - 1}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1) rotateY(0deg)';
        });

        // Add staggered animation on load
        setTimeout(() => {
            card.classList.add('fade-in');
        }, index * 200);
    });

    // Add interactive effects to skill items
    const skillItems = document.querySelectorAll('.skill-item');
    skillItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            // Add a subtle glow effect instead of pulse
            item.style.boxShadow = '0 0 15px rgba(0, 168, 255, 0.6)';
            setTimeout(() => {
                item.style.boxShadow = '';
            }, 300);
        });

        // Add staggered animation on load
        setTimeout(() => {
            item.classList.add('fade-in');
        }, index * 50);
    });

    // Add interactive effects to course items
    const courseItems = document.querySelectorAll('.course-item');
    courseItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            // Add a subtle glow effect
            item.style.boxShadow = '0 0 15px rgba(0, 168, 255, 0.6)';
            setTimeout(() => {
                item.style.boxShadow = '';
            }, 300);
        });

        // Add staggered animation on load
        setTimeout(() => {
            item.classList.add('fade-in');
        }, index * 50);
    });

    // Add parallax effect to stars
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const stars = document.querySelector('body::before');
        if (stars) {
            stars.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}

// Dynamic color system
function createDynamicColors() {
    const root = document.documentElement;
    let hue = 200; // Start with blue
    let isLightTheme = false;

    function updateColors() {
        const saturation = 80 + Math.sin(Date.now() * 0.0005) * 15;
        const lightness = isLightTheme ? 
            (40 + Math.sin(Date.now() * 0.001) * 8) : 
            (50 + Math.sin(Date.now() * 0.001) * 8);
        
        root.style.setProperty('--accent', `hsl(${hue}, ${saturation}%, ${lightness}%)`);
        root.style.setProperty('--accent-2', `hsl(${hue + 20}, ${saturation}%, ${lightness - 10}%)`);
        root.style.setProperty('--accent-3', `hsl(${hue - 20}, ${saturation}%, ${lightness + 10}%)`);
        root.style.setProperty('--accent-4', `hsl(${hue + 40}, ${saturation}%, ${lightness - 5}%)`);
    }

    // Update colors every 200ms for smoother transitions
    setInterval(updateColors, 200);

    // Add mouse movement effect
    let targetHue = 200;
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        
        // Slightly adjust hue based on mouse position
        targetHue = 200 + (x - 0.5) * 20;
    });

    // Smooth hue transition
    function smoothHueTransition() {
        const diff = targetHue - hue;
        hue += diff * 0.05; // Smooth interpolation
    }
    
    setInterval(smoothHueTransition, 50);

    // Watch for theme changes
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                isLightTheme = document.body.classList.contains('light-theme');
            }
        });
    });

    observer.observe(document.body, {
        attributes: true,
        attributeFilter: ['class']
    });

    // Initialize theme state
    isLightTheme = document.body.classList.contains('light-theme');
}

// Add typing effect to hero subtitle
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Add interactive scroll effects
function addScrollEffects() {
    const sections = document.querySelectorAll('.section');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered animations
                setTimeout(() => {
                    entry.target.classList.add('fade-in');
                }, index * 200);
                
                // Add dynamic color shift
                entry.target.style.animation = 'colorShift 2s ease-in-out';
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(updateActiveSection, 100));

// Initialize all interactive features
document.addEventListener('DOMContentLoaded', () => {
    addInteractiveElements();
    createDynamicColors();
    addScrollEffects();
    
    // Add typing effect to hero subtitle
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const originalText = heroSubtitle.textContent;
        setTimeout(() => {
            typeWriter(heroSubtitle, originalText, 80);
        }, 1000);
    }
}); 