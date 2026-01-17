// ===================================
// SMOOTH SCROLLING & NAVIGATION
// ===================================

// Get all navigation links
const navLinks = document.querySelectorAll('.nav-item, .hero-buttons a[href^="#"]');

// Smooth scroll to sections
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');

        if (targetId && targetId.startsWith('#')) {
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const navHeight = document.querySelector('.bottom-nav').offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ===================================
// ACTIVE SECTION HIGHLIGHTING
// ===================================

const sections = document.querySelectorAll('section[id]');
const bottomNavItems = document.querySelectorAll('.bottom-nav .nav-item');

function highlightActiveSection() {
    const scrollPosition = window.scrollY + 200;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            // Remove active class from all nav items
            bottomNavItems.forEach(item => item.classList.remove('active'));

            // Add active class to current section's nav item
            const activeNavItem = document.querySelector(`.bottom-nav .nav-item[data-section="${sectionId}"]`);
            if (activeNavItem) {
                activeNavItem.classList.add('active');
            }
        }
    });
}

// Run on scroll
window.addEventListener('scroll', highlightActiveSection);

// Run on page load
window.addEventListener('load', highlightActiveSection);

// ===================================
// SCROLL ANIMATIONS
// ===================================

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all cards and sections
const animatedElements = document.querySelectorAll(
    '.glass-card, .stat-card, .highlight-card, .project-card, .education-card, .certification-card'
);

animatedElements.forEach(el => {
    el.classList.add('scroll-animate');
    observer.observe(el);
});

// ===================================
// CONTACT FORM HANDLING
// ===================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Basic validation
        if (!name || !email || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Simulate form submission (replace with actual backend call)
        showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');

        // Reset form
        contactForm.reset();
    });
}

// ===================================
// NOTIFICATION SYSTEM
// ===================================

function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'rgba(0, 191, 255, 0.95)' : 'rgba(255, 50, 50, 0.95)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        display: flex;
        align-items: center;
        gap: 0.8rem;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        backdrop-filter: blur(10px);
        font-family: 'Outfit', sans-serif;
        font-weight: 500;
    `;

    // Add to body
    document.body.appendChild(notification);

    // Remove after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// Add notification animations to document
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===================================
// PROFILE IMAGE PLACEHOLDER
// ===================================

// Replace placeholder with a generated profile image
window.addEventListener('load', () => {
    const profileImg = document.getElementById('profileImg');
    if (profileImg && profileImg.src.includes('placeholder')) {
        // Generate a gradient avatar
        const canvas = document.createElement('canvas');
        canvas.width = 300;
        canvas.height = 300;
        const ctx = canvas.getContext('2d');

        // Create gradient background
        const gradient = ctx.createLinearGradient(0, 0, 300, 300);
        gradient.addColorStop(0, '#9d4edd');
        gradient.addColorStop(1, '#c77dff');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 300, 300);

        // Add initials
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 120px Outfit, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NP', 150, 150);

        // Set as image source
        profileImg.src = canvas.toDataURL();
    }
});

// ===================================
// SKILL BARS ANIMATION
// ===================================

// Animate skill bars when they come into view
const skillBars = document.querySelectorAll('.skill-progress');

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            const width = bar.style.width;
            bar.style.width = '0';

            setTimeout(() => {
                bar.style.width = width;
            }, 100);

            skillObserver.unobserve(bar);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => skillObserver.observe(bar));

// ===================================
// SCROLL TO TOP ON REFRESH
// ===================================

// Ensure page starts at top on load
window.addEventListener('beforeunload', () => {
    window.scrollTo(0, 0);
});

// ===================================
// DYNAMIC YEAR UPDATE
// ===================================

// Update copyright year automatically
const currentYear = new Date().getFullYear();
const footerText = document.querySelector('.footer p');
if (footerText) {
    footerText.innerHTML = `&copy; ${currentYear} Namrata Patil. Built with passion 💙`;
}

// ===================================
// PERFORMANCE OPTIMIZATION
// ===================================

// Debounce scroll events for better performance
let scrollTimeout;
window.addEventListener('scroll', () => {
    if (scrollTimeout) {
        window.cancelAnimationFrame(scrollTimeout);
    }

    scrollTimeout = window.requestAnimationFrame(() => {
        highlightActiveSection();
    });
}, { passive: true });

// ===================================
// ACCESSIBILITY ENHANCEMENTS
// ===================================

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    // Navigate sections with arrow keys
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const currentSection = getCurrentSection();
        const allSections = Array.from(sections);
        const currentIndex = allSections.indexOf(currentSection);

        let nextIndex;
        if (e.key === 'ArrowDown') {
            nextIndex = Math.min(currentIndex + 1, allSections.length - 1);
        } else {
            nextIndex = Math.max(currentIndex - 1, 0);
        }

        if (nextIndex !== currentIndex) {
            const nextSection = allSections[nextIndex];
            const navHeight = document.querySelector('.bottom-nav').offsetHeight;
            window.scrollTo({
                top: nextSection.offsetTop - navHeight - 20,
                behavior: 'smooth'
            });
        }
    }
});

function getCurrentSection() {
    const scrollPosition = window.scrollY + 200;

    for (const section of sections) {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            return section;
        }
    }

    return sections[0];
}

// ===================================
// CONSOLE MESSAGE
// ===================================

console.log('%c👋 Welcome to Namrata Patil\'s Portfolio!', 'color: #00BFFF; font-size: 20px; font-weight: bold;');
console.log('%cInterested in the code? Check out my GitHub: https://github.com/NamrataPatil-data', 'color: #00C6FF; font-size: 14px;');

// ===================================
// LOADING ANIMATION
// ===================================

// Add a subtle fade-in effect on page load
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';

    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===================================
// 3D ANIMATED BACKGROUND
// ===================================

class Particle3D {
    constructor(canvas) {
        this.canvas = canvas;
        this.reset();
        this.life = Math.random();
    }

    reset() {
        this.x = Math.random() * this.canvas.width;
        this.y = Math.random() * this.canvas.height;
        this.z = Math.random() * 1000;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.vz = (Math.random() - 0.5) * 2;
        this.size = Math.random() * 2 + 0.5; // Smaller particles (was 3 + 1)
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        this.type = Math.floor(Math.random() * 4); // 0: circle, 1: square, 2: triangle, 3: hexagon
        this.pulseSpeed = Math.random() * 0.02 + 0.01;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.z += this.vz;
        this.rotation += this.rotationSpeed;
        this.life += this.pulseSpeed;

        // Wrap around edges
        if (this.x < 0) this.x = this.canvas.width;
        if (this.x > this.canvas.width) this.x = 0;
        if (this.y < 0) this.y = this.canvas.height;
        if (this.y > this.canvas.height) this.y = 0;
        if (this.z < 0 || this.z > 1000) this.reset();
    }

    draw(ctx) {
        const scale = 1000 / (1000 - this.z);
        const x2d = (this.x - this.canvas.width / 2) * scale + this.canvas.width / 2;
        const y2d = (this.y - this.canvas.height / 2) * scale + this.canvas.height / 2;
        const size = this.size * scale;

        // Calculate opacity based on depth and pulse
        const depthOpacity = Math.max(0, 1 - this.z / 1000);
        const pulse = Math.sin(this.life) * 0.3 + 0.7;
        const opacity = depthOpacity * pulse * 0.4; // Reduced opacity (was 0.6)

        ctx.save();
        ctx.translate(x2d, y2d);
        ctx.rotate(this.rotation);

        // Gradient color based on position
        // Gradient color based on position
        const hue = (this.z / 1000) * 30 + 260; // Purple range (260-290)
        ctx.fillStyle = `hsla(${hue}, 100%, 70%, ${opacity})`;
        ctx.strokeStyle = `hsla(${hue}, 100%, 80%, ${opacity * 0.8})`;
        ctx.lineWidth = 1;

        // Draw different shapes
        switch (this.type) {
            case 0: // Circle
                ctx.beginPath();
                ctx.arc(0, 0, size, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                break;
            case 1: // Square
                ctx.fillRect(-size, -size, size * 2, size * 2);
                ctx.strokeRect(-size, -size, size * 2, size * 2);
                break;
            case 2: // Triangle
                ctx.beginPath();
                ctx.moveTo(0, -size);
                ctx.lineTo(size, size);
                ctx.lineTo(-size, size);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                break;
            case 3: // Hexagon
                ctx.beginPath();
                for (let i = 0; i < 6; i++) {
                    const angle = (Math.PI / 3) * i;
                    const x = Math.cos(angle) * size;
                    const y = Math.sin(angle) * size;
                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                break;
        }

        ctx.restore();
    }
}

class FloatingShape {
    constructor(canvas) {
        this.canvas = canvas;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 60 + 20; // Smaller shapes (was 80 + 40)
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.005;
        this.type = Math.floor(Math.random() * 3);
        this.opacity = Math.random() * 0.15 + 0.05;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.rotation += this.rotationSpeed;

        // Bounce off edges
        if (this.x < -this.size || this.x > this.canvas.width + this.size) this.vx *= -1;
        if (this.y < -this.size || this.y > this.canvas.height + this.size) this.vy *= -1;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.strokeStyle = `rgba(157, 78, 221, ${this.opacity * 0.5})`; // Purple with lower opacity
        ctx.lineWidth = 1; // Thinner lines

        switch (this.type) {
            case 0: // Circle
                ctx.beginPath();
                ctx.arc(0, 0, this.size, 0, Math.PI * 2);
                ctx.stroke();
                break;
            case 1: // Square
                ctx.strokeRect(-this.size / 2, -this.size / 2, this.size, this.size);
                break;
            case 2: // Triangle
                ctx.beginPath();
                ctx.moveTo(0, -this.size / 2);
                ctx.lineTo(this.size / 2, this.size / 2);
                ctx.lineTo(-this.size / 2, this.size / 2);
                ctx.closePath();
                ctx.stroke();
                break;
        }

        ctx.restore();
    }
}

// Initialize 3D Background Animation
function init3DBackground() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particles = [];
    let shapes = [];
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Create particles
    // Create particles - Reduced count
    const particleCount = Math.min(60, Math.floor((canvas.width * canvas.height) / 20000));
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle3D(canvas));
    }

    // Create floating shapes
    for (let i = 0; i < 8; i++) {
        shapes.push(new FloatingShape(canvas));
    }

    // Mouse tracking
    document.addEventListener('mousemove', (e) => {
        targetMouseX = e.clientX;
        targetMouseY = e.clientY;
    });

    // Draw connections between nearby particles
    function drawConnections() {
        ctx.strokeStyle = 'rgba(157, 78, 221, 0.05)'; // Subtle purple connections
        ctx.lineWidth = 1;

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    const opacity = (1 - distance / 150) * 0.15; // Reduced connection opacity
                    ctx.strokeStyle = `rgba(157, 78, 221, ${opacity})`;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    // Animation loop
    function animate() {
        // Smooth mouse following
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;

        // Clear canvas with slight trail effect
        // Clear canvas with slight trail effect - adjusted for black/purple bg
        ctx.fillStyle = 'rgba(10, 10, 10, 0.2)'; // Darker trail for black bg
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Update and draw floating shapes
        shapes.forEach(shape => {
            shape.update();
            shape.draw(ctx);
        });

        // Draw connections
        drawConnections();

        // Update and draw particles
        particles.forEach(particle => {
            // Mouse interaction
            const dx = mouseX - particle.x;
            const dy = mouseY - particle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 200) {
                const force = (200 - distance) / 200;
                particle.vx -= (dx / distance) * force * 0.1;
                particle.vy -= (dy / distance) * force * 0.1;
            }

            // Damping
            particle.vx *= 0.99;
            particle.vy *= 0.99;

            particle.update();
            particle.draw(ctx);
        });

        requestAnimationFrame(animate);
    }

    animate();
}

// Start 3D background when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init3DBackground);
} else {
    init3DBackground();
}

// ===================================
// ANIMATED ROBOT
// ===================================

class Robot {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.canvas = document.createElement('canvas');
        this.container.appendChild(this.canvas);
        this.ctx = this.canvas.getContext('2d');

        this.resize();
        window.addEventListener('resize', () => this.resize());

        this.frame = 0;
        this.animate();
    }

    resize() {
        this.canvas.width = this.container.clientWidth;
        this.canvas.height = this.container.clientHeight;
        this.scale = Math.min(this.canvas.width, this.canvas.height) / 400;
    }

    drawRoundedRect(x, y, width, height, radius) {
        this.ctx.beginPath();
        this.ctx.moveTo(x + radius, y);
        this.ctx.lineTo(x + width - radius, y);
        this.ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
        this.ctx.lineTo(x + width, y + height - radius);
        this.ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
        this.ctx.lineTo(x + radius, y + height);
        this.ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
        this.ctx.lineTo(x, y + radius);
        this.ctx.quadraticCurveTo(x, y, x + radius, y);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.frame++;

        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const s = this.scale;

        // Float animation
        const floatY = Math.sin(this.frame * 0.05) * 10 * s;

        this.ctx.save();
        this.ctx.translate(centerX, centerY + floatY);

        // Robot Style
        this.ctx.strokeStyle = '#c77dff';
        this.ctx.lineWidth = 4 * s;
        this.ctx.fillStyle = 'rgba(26, 10, 46, 0.8)'; // Dark purple bg

        // --- BODY ---
        this.drawRoundedRect(-60 * s, -40 * s, 120 * s, 100 * s, 20 * s);

        // --- HEAD ---
        this.ctx.fillStyle = 'rgba(26, 10, 46, 0.9)';
        this.drawRoundedRect(-50 * s, -110 * s, 100 * s, 60 * s, 15 * s);

        // --- EYES ---
        const blink = Math.sin(this.frame * 0.1) > 0.98 ? 0.1 : 1; // Random blink

        // Left Eye
        this.ctx.fillStyle = '#9d4edd';
        this.ctx.shadowBlur = 15 * s;
        this.ctx.shadowColor = '#9d4edd';
        this.ctx.beginPath();
        this.ctx.arc(-20 * s, -80 * s, 12 * s, 0, Math.PI * 2);
        this.ctx.fill();

        // Right Eye
        this.ctx.beginPath();
        this.ctx.arc(20 * s, -80 * s, 12 * s, 0, Math.PI * 2);
        this.ctx.fill();

        this.ctx.shadowBlur = 0;

        // --- ANTENNA ---
        this.ctx.beginPath();
        this.ctx.moveTo(0, -110 * s);
        this.ctx.lineTo(0, -130 * s);
        this.ctx.stroke();

        this.ctx.beginPath();
        this.ctx.arc(0, -135 * s, 5 * s, 0, Math.PI * 2);
        this.ctx.fillStyle = '#c77dff';
        this.ctx.fill();

        // --- ARMS ---
        // Left Arm (Static)
        this.ctx.fillStyle = 'rgba(26, 10, 46, 0.8)';
        this.drawRoundedRect(-90 * s, -20 * s, 20 * s, 60 * s, 10 * s);

        // Right Arm (Waving)
        this.ctx.save();
        this.ctx.translate(70 * s, -20 * s); // Shoulder pivot

        // Wave rotation
        const waveAngle = Math.sin(this.frame * 0.1) * 0.5 - 2.5; // Oscillate around -2.5 rad
        this.ctx.rotate(waveAngle);

        this.drawRoundedRect(0, 0, 20 * s, 70 * s, 10 * s);

        // Hand
        this.ctx.beginPath();
        this.ctx.arc(10 * s, 75 * s, 12 * s, 0, Math.PI * 2);
        this.ctx.fillStyle = '#c77dff';
        this.ctx.fill();

        this.ctx.restore();

        // --- SHADOW ---
        this.ctx.restore(); // Restore from float translation

        this.ctx.fillStyle = 'rgba(157, 78, 221, 0.2)';
        this.ctx.beginPath();
        this.ctx.ellipse(centerX, centerY + 80 * s, 60 * s + (floatY * 0.5), 10 * s, 0, 0, Math.PI * 2);
        this.ctx.fill();

        requestAnimationFrame(() => this.animate());
    }
}

// Initialize Robot
window.addEventListener('load', () => {
    new Robot('robot-container');
});
