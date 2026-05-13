/**
 * Kanza Group | Premium Cinematic Experience
 * Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. Premium Loading Screen
       ========================================================================== */
    const loader = document.getElementById('loader');
    const progressBar = document.querySelector('.loading-progress');
    
    // Simulate loading progress
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 100) progress = 100;
        progressBar.style.width = `${progress}%`;
        
        if (progress === 100) {
            clearInterval(progressInterval);
            setTimeout(() => {
                loader.classList.add('hidden');
                document.body.style.overflow = 'auto'; // Re-enable scrolling
                initRevealAnimations(); // Trigger initial reveals
            }, 500);
        }
    }, 150);

    // Prevent scrolling while loading
    document.body.style.overflow = 'hidden';


    /* ==========================================================================
       2. Custom Cursor
       ========================================================================== */
    const cursor = document.getElementById('custom-cursor');
    const follower = document.getElementById('custom-cursor-follower');
    
    if (window.innerWidth > 1024) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let followerX = mouseX;
        let followerY = mouseY;
        
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Immediate cursor update
            cursor.style.left = `${mouseX}px`;
            cursor.style.top = `${mouseY}px`;
        });
        
        // Smooth follower animation loop
        const animateFollower = () => {
            // Easing for follower
            followerX += (mouseX - followerX) * 0.15;
            followerY += (mouseY - followerY) * 0.15;
            
            follower.style.left = `${followerX}px`;
            follower.style.top = `${followerY}px`;
            
            requestAnimationFrame(animateFollower);
        };
        animateFollower();
        
        // Hover Effects for Interactive Elements
        const interactiveElements = document.querySelectorAll('a, button, .node-point, .feature-card-premium');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => document.body.classList.add('hovering'));
            el.addEventListener('mouseleave', () => document.body.classList.remove('hovering'));
        });
    }


    /* ==========================================================================
       3. Navbar & Mobile Menu
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    
    // Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Toggle Menu
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('active');
        mobileMenu.classList.toggle('open');
        document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : 'auto';
    });

    // Close menu on link click
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('active');
            mobileMenu.classList.remove('open');
            document.body.style.overflow = 'auto';
        });
    });


    /* ==========================================================================
       4. Canvas Particle System (High Performance)
       ========================================================================== */
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    
    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2.5 + 0.5;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * -1 - 0.2; // Move up generally
            this.opacity = Math.random() * 0.5 + 0.1;
            // Golden color
            this.color = `rgba(212, 175, 55, ${this.opacity})`;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Reset if out of bounds
            if (this.y < 0) {
                this.y = canvas.height;
                this.x = Math.random() * canvas.width;
            }
            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
        }
        
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = 'rgba(212, 175, 55, 0.8)';
            ctx.fill();
        }
    }

    const initParticles = () => {
        const particleCount = window.innerWidth < 768 ? 30 : 70;
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    };
    initParticles();

    const animateParticles = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    };
    animateParticles();


    /* ==========================================================================
       5. Cinematic Parallax & Mouse Move Effects
       ========================================================================== */
    const bgParallax = document.getElementById('bg-parallax');
    const heroSection = document.getElementById('home');
    
    if (window.innerWidth > 1024) {
        heroSection.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 20; // max 20px move
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            
            requestAnimationFrame(() => {
                bgParallax.style.transform = `translate(${-x}px, ${-y}px) scale(1.1)`;
            });
        });
        
        heroSection.addEventListener('mouseleave', () => {
            requestAnimationFrame(() => {
                bgParallax.style.transform = `translate(0, 0) scale(1.1)`;
            });
        });
    }


    /* ==========================================================================
       6. 3D Gear Generation, Rotation Logic & Interaction
       ========================================================================== */
    // A. Generate Gear Teeth Dynamically for perfection
    const teethContainer = document.getElementById('gear-teeth');
    const numTeeth = 24;
    
    for (let i = 0; i < numTeeth; i++) {
        const tooth = document.createElement('div');
        tooth.className = 'gear-tooth';
        // 360 / 24 = 15 degrees per tooth
        tooth.style.transform = `rotate(${i * 15}deg)`;
        teethContainer.appendChild(tooth);
    }

    // B. Setup Nodes Initial Positions
    const orbitalNodes = document.querySelectorAll('.orbital-node');
    orbitalNodes.forEach(node => {
        const angle = parseInt(node.getAttribute('data-angle'));
        node.style.transform = `rotate(${angle}deg)`;
    });

    // C. JS-Driven Smooth Rotation & Counter-Rotation
    const mainGear = document.getElementById('main-gear');
    const orbitalNodesContainer = document.getElementById('orbital-nodes');
    const gearCore = document.querySelector('.gear-core');
    const showcase = document.getElementById('gear-showcase');
    
    let gearRotation = 0;
    let isGearHovered = false;
    
    showcase.addEventListener('mouseenter', () => isGearHovered = true);
    showcase.addEventListener('mouseleave', () => isGearHovered = false);

    // Override CSS animation fallback to prevent conflict
    mainGear.style.animation = 'none';
    orbitalNodesContainer.style.animation = 'none';
    gearCore.style.animation = 'none';

    function rotateGearSystem() {
        if (!isGearHovered) {
            gearRotation += 0.12; // Slow, cinematic rotation speed
            if (gearRotation >= 360) gearRotation -= 360;
        }

        // Apply rotation to assembly
        mainGear.style.transform = `rotate(${gearRotation}deg)`;
        orbitalNodesContainer.style.transform = `rotate(${gearRotation}deg)`;
        
        // Counter-rotate the core to keep content upright
        gearCore.style.transform = `translate(-50%, -50%) rotate(-${gearRotation}deg)`;
        
        // Counter-rotate the individual nodes
        orbitalNodes.forEach(node => {
            const angle = parseInt(node.getAttribute('data-angle'));
            const point = node.querySelector('.node-point');
            // Counter current gear rotation PLUS the node's initial angle
            point.style.transform = `rotate(${-(angle + gearRotation)}deg)`;
        });

        requestAnimationFrame(rotateGearSystem);
    }
    
    // Start rotation loop
    rotateGearSystem();

    // D. Node Interaction Logic
    const gearData = {
        1: {
            title: "خدمات الصيانة",
            desc: "أحدث التقنيات لضمان الكفاءة القصوى",
            img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        2: {
            title: "أجهزة الرش",
            desc: "تكنولوجيا الرش الذكي والمستدام",
            img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" // Updated image
        },
        3: {
            title: "مكافحة الآفات",
            desc: "حلول بيئية آمنة لحماية محاصيلك",
            img: "https://images.unsplash.com/photo-1599839619722-39751411ea63?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        4: {
            title: "مبيدات الصحة",
            desc: "أعلى معايير الجودة للصحة العامة",
            img: "https://images.unsplash.com/photo-1584483756209-41d9990e1f74?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        }
    };

    const coreDisplay = document.getElementById('core-display');
    const coreTitle = document.getElementById('core-title');
    const coreDesc = document.getElementById('core-desc');
    const coreImg = document.getElementById('core-img');

    document.querySelectorAll('.node-point').forEach(point => {
        point.addEventListener('click', function(e) {
            const parentNode = this.closest('.orbital-node');
            
            // Check if already active
            if (this.classList.contains('active')) return;

            // Remove active from all
            document.querySelectorAll('.node-point').forEach(p => p.classList.remove('active'));
            
            // Add active to clicked
            this.classList.add('active');

            const id = parentNode.getAttribute('data-id');
            const data = gearData[id];

            // Fade out
            coreDisplay.classList.remove('active');

            // Update content and fade in after delay
            setTimeout(() => {
                coreTitle.textContent = data.title;
                coreDesc.textContent = data.desc;
                coreImg.src = data.img;
                
                coreDisplay.classList.add('active');
            }, 400); // 400ms matches the CSS transition time
            
            // Small interaction scale effect on the showcase
            showcase.style.transform = 'scale(0.98)';
            setTimeout(() => {
                showcase.style.transform = 'scale(1)';
            }, 200);
        });
    });


    /* ==========================================================================
       7. Intersection Observer for Scroll Reveals
       ========================================================================== */
    function initRevealAnimations() {
        const revealElements = document.querySelectorAll('.animate-fade-up, .animate-scale-in');
        
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -100px 0px', // Trigger slightly before it comes into view
            threshold: 0.1
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    // Stop observing once revealed
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        revealElements.forEach(el => {
            revealObserver.observe(el);
        });
        
        // Immediately reveal hero elements if they are in viewport
        setTimeout(() => {
            document.querySelectorAll('.hero .animate-fade-up, .hero .animate-scale-in').forEach(el => {
                el.classList.add('revealed');
            });
        }, 100);
    }
    
    // Fallback: If loader is bypassed somehow, initialize reveals anyway
    setTimeout(() => {
        if(document.querySelectorAll('.revealed').length === 0) {
            initRevealAnimations();
        }
    }, 3000);

});