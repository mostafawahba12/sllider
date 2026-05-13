/**
 * Main JavaScript File for Kanza Group Cinematic Hero
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================================================
       1. Navbar Scroll Effect
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       2. Mobile Menu Toggle
       ========================================================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
        // Toggle icon between bars and times
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileMenu.classList.contains('open')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    /* ==========================================================================
       3. Button Ripple Effect
       ========================================================================== */
    const rippleButtons = document.querySelectorAll('.ripple');
    
    rippleButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Prevent recreating if clicking very fast
            const existingRipple = button.querySelector('.ripple-span');
            if (existingRipple) {
                existingRipple.remove();
            }

            const circle = document.createElement('span');
            circle.classList.add('ripple-span');
            
            // Calculate position
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            circle.style.width = circle.style.height = `${size}px`;
            
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            circle.style.left = `${x}px`;
            circle.style.top = `${y}px`;
            
            button.appendChild(circle);
            
            // Remove after animation completes
            setTimeout(() => {
                circle.remove();
            }, 600);
        });
    });

    /* ==========================================================================
       4. Floating Particles Generation
       ========================================================================== */
    const particlesContainer = document.getElementById('particles-container');
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }

    function createParticle() {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Random size between 2px and 6px
        const size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random position
        particle.style.left = `${Math.random() * 100}vw`;
        
        // Random animation duration and delay
        const duration = Math.random() * 10 + 10; // 10s to 20s
        const delay = Math.random() * 10;
        
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;
        
        particlesContainer.appendChild(particle);
        
        // Recreate particle when animation ends to keep it infinite but organic
        setTimeout(() => {
            particle.remove();
            createParticle();
        }, (duration + delay) * 1000);
    }

    /* ==========================================================================
       5. Interactive 3D Gear Logic
       ========================================================================== */
    // Content Data for different gear segments
    const gearData = {
        1: {
            title: "خدمات الصيانة",
            desc: "صيانة دورية بأحدث التقنيات",
            img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        2: {
            title: "أجهزة الرش",
            desc: "أحدث معدات الرش العالمية",
            img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        3: {
            title: "مكافحة الآفات",
            desc: "حلول آمنة وفعالة لحماية المحاصيل",
            img: "https://images.unsplash.com/photo-1599839619722-39751411ea63?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        4: {
            title: "مبيدات الصحة",
            desc: "منتجات مطابقة للمعايير البيئية",
            img: "https://images.unsplash.com/photo-1584483756209-41d9990e1f74?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        }
    };

    const gearNodes = document.querySelectorAll('.gear-node');
    const contentDisplay = document.getElementById('content-display');
    const centerTitle = document.getElementById('center-title');
    const centerDesc = document.getElementById('center-desc');
    const centerImg = document.getElementById('center-img');

    gearNodes.forEach(node => {
        node.addEventListener('click', function() {
            // Check if already active
            if (this.classList.contains('active')) return;

            // Remove active from all
            gearNodes.forEach(n => n.classList.remove('active'));
            
            // Add active to clicked
            this.classList.add('active');

            // Get data ID
            const id = this.getAttribute('data-id');
            const data = gearData[id];

            // Fade out content
            contentDisplay.classList.remove('active');

            // Wait for fade out, then update and fade in
            setTimeout(() => {
                centerTitle.textContent = data.title;
                centerDesc.textContent = data.desc;
                centerImg.src = data.img;
                
                contentDisplay.classList.add('active');
            }, 300); // 300ms matches the half of CSS transition roughly
        });
    });

    /* ==========================================================================
       6. Scroll Fade Up Animations (Intersection Observer)
       ========================================================================== */
    const fadeElements = document.querySelectorAll('.fade-up');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // trigger when 15% of element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once faded in
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => {
        observer.observe(el);
    });

    /* ==========================================================================
       7. Mouse Move Parallax Background Effect
       ========================================================================== */
    const heroBg = document.getElementById('hero-bg');
    const heroSection = document.getElementById('home');

    if (window.innerWidth > 768) { // Only on desktop to save performance on mobile
        heroSection.addEventListener('mousemove', (e) => {
            requestAnimationFrame(() => {
                const x = (window.innerWidth - e.pageX * 2) / 90;
                const y = (window.innerHeight - e.pageY * 2) / 90;
                
                heroBg.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.1)`;
            });
        });
        
        // Reset on mouse leave
        heroSection.addEventListener('mouseleave', () => {
            requestAnimationFrame(() => {
                heroBg.style.transform = `translate3d(0, 0, 0) scale(1.1)`;
            });
        });
    }

});