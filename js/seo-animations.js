// Enhanced SEO Content Animations and Interactions - 2025 Version

document.addEventListener('DOMContentLoaded', function() {
    // Initialize scroll-triggered animations
    initScrollAnimations();

    // Initialize hover effects for specific elements
    initHoverEffects();

    // Initialize 3D parallax effects (ensure target elements exist or are planned)
    initParallaxEffects();
});

// Scroll-triggered animations
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        // Define selectors for elements to animate on scroll
        // Example selectors (adjust based on actual HTML structure or future plans):
        '.seo-content, .entity-highlight, .faq-section [itemtype="https://schema.org/Question"], ' +
        '.step-by-step li, .use-case, .testimonials blockquote, ' +
        '.local-stats, .research-content, .recent-updates, .future-roadmap, ' +
        '.online-preview, .feature-card, .demo-item, .paper-content > div' // Added some potentially relevant classes
    );

    if (typeof IntersectionObserver === 'undefined') {
        console.warn("IntersectionObserver not supported, scroll animations disabled.");
        animatedElements.forEach(element => {
            element.style.opacity = '1'; // Show elements directly if observer isn't supported
        });
        return;
    }

    const options = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the element is visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target); // Animate only once
            }
        });
    }, options);

    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)'; // Start slightly lower
        element.style.transition = 'opacity 0.7s ease-out, transform 0.7s ease-out';
        observer.observe(element);
    });
}

// Interactive hover effects
function initHoverEffects() {
    // Hover effect for tech specs list items
    const techSpecItems = document.querySelectorAll('.tech-specs li'); // Target class needs to exist in HTML
    techSpecItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const randomColor = getRandomGradient(); // Assuming this function exists
            this.style.borderLeft = `3px solid ${randomColor}`;
            this.style.animation = 'glowPulse 2s infinite'; // Requires @keyframes glowPulse
        });

        item.addEventListener('mouseleave', function() {
            this.style.borderLeft = '3px solid #6366f1'; // Reset to default
            this.style.animation = 'none';
        });
    });

    // Interaction for step-by-step list items
    const stepItems = document.querySelectorAll('.step-by-step li'); // Target class needs to exist in HTML
    stepItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateX(10px)';
            const indicator = this.querySelector('::before');
            if (indicator) indicator.style.transform = 'scale(1.2)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateX(0)';
            const indicator = this.querySelector('::before');
            if (indicator) indicator.style.transform = 'scale(1)';
        });
    });
}

// 3D Parallax effect based on mouse movement
function initParallaxEffects() {
    // Apply effect to elements with class .keyword-clusters (if it exists)
    const parallaxTarget = document.querySelector('.keyword-clusters');
    if (parallaxTarget) {
        document.addEventListener('mousemove', function(e) {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
            parallaxTarget.style.transform = `perspective(1000px) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });

        parallaxTarget.addEventListener('mouseleave', function() {
            parallaxTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'; // Reset
        });
    }

    // Add mouse-tracking particles to elements with class .case-studies (if it exists)
    const particleEffectTarget = document.querySelector('.case-studies');
    if (particleEffectTarget) {
        const particleContainer = document.createElement('div');
        particleContainer.className = 'particle-container';
        Object.assign(particleContainer.style, {
            position: 'absolute', top: '0', left: '0', width: '100%', height: '100%',
            pointerEvents: 'none', zIndex: '1', overflow: 'hidden' // Added overflow hidden
        });
        particleEffectTarget.style.position = 'relative'; // Ensure target is positioned
        particleEffectTarget.insertBefore(particleContainer, particleEffectTarget.firstChild);

        particleEffectTarget.addEventListener('mousemove', function(e) {
            // Get coordinates relative to the container
            const rect = particleEffectTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            createParticle(x, y, particleContainer);
        });
    }

    // Add pulsing glow effect to elements with class .online-preview (if it exists)
    const glowTarget = document.querySelector('.online-preview');
    if (glowTarget) {
        const glowEffect = document.createElement('div');
        glowEffect.className = 'glow-effect';
        Object.assign(glowEffect.style, {
             position: 'absolute', top: '0', left: '-100%', width: '50%', height: '100%',
             background: 'linear-gradient(90deg, transparent, rgba(99, 102, 241, 0.2), transparent)',
             transform: 'skewX(-25deg)', pointerEvents: 'none', zIndex: '1'
        });

        glowTarget.style.position = 'relative'; // Ensure target is positioned
        glowTarget.style.overflow = 'hidden'; // Keep glow contained
        glowTarget.appendChild(glowEffect);

        // Animate the glow effect
        setInterval(() => {
            glowEffect.style.transition = 'none';
            glowEffect.style.left = '-100%';
            setTimeout(() => {
                glowEffect.style.transition = 'left 1.5s ease-in-out'; // Corrected transition property
                glowEffect.style.left = '100%';
            }, 50); // Short delay before starting transition
        }, 3000); // Repeat every 3 seconds
    }
}

// Particle creation function (helper for initParallaxEffects)
function createParticle(x, y, container) {
    if (!container) return;
    const particle = document.createElement('div');
    particle.className = 'mouse-particle'; // Use a class for styling via CSS
    Object.assign(particle.style, {
        position: 'absolute',
        left: `${x}px`,
        top: `${y}px`,
        width: '5px',
        height: '5px',
        borderRadius: '50%',
        background: `hsl(${Math.random() * 360}, 70%, 70%)`, // Random color
        opacity: '1',
        transition: 'opacity 0.5s ease-out, transform 0.5s ease-out'
    });

    container.appendChild(particle);

    // Animate and remove particle
    requestAnimationFrame(() => {
         const angle = Math.random() * Math.PI * 2;
         const distance = Math.random() * 30 + 10;
         particle.style.opacity = '0';
         particle.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) scale(0.5)`;
    });

    setTimeout(() => {
        particle.remove();
    }, 500); // Remove after animation
}

// Helper function to get a random gradient color (example)
function getRandomGradient() {
    const hue1 = Math.random() * 360;
    const hue2 = (hue1 + 30) % 360;
    return `linear-gradient(45deg, hsl(${hue1}, 80%, 60%), hsl(${hue2}, 80%, 60%))`;
    // Note: Using gradient for border-left might not work as expected.
    // Consider returning a single HSL color instead:
    // return `hsl(${hue1}, 80%, 60%)`;
}