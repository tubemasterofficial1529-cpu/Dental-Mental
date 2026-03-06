// Initialize Animations
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 800,
        easing: 'ease-out',
        once: true
    });

    console.log("Dental Mental - Website Initialized");

    // Smooth Scroll for Anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Simple Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = "0 4px 12px rgba(0,0,0,0.05)";
            navbar.style.background = "rgba(255, 255, 255, 0.95)";
        } else {
            navbar.style.boxShadow = "none";
            navbar.style.background = "rgba(255, 255, 255, 0.8)";
        }
    });

    // Mobile Toggle (Placeholder)
    const mobileToggle = document.getElementById('mobile-toggle');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            alert("Mobile Menu functionality to be implemented!");
        });
    }
    // Stats Counter Animation
    const statsSection = document.getElementById('stats');
    let counted = false;

    function startCounter() {
        if (!statsSection) return;

        const sectionTop = statsSection.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;

        if (sectionTop < screenPosition && !counted) {
            counted = true;
            const counters = document.querySelectorAll('.stat-number');

            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps

                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.innerText = Math.ceil(current) + (target % 1 !== 0 ? '' : '+'); // Add + for integers
                        if (target % 1 !== 0) counter.innerText = current.toFixed(1); // Handle decimals like 4.9
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target + (target % 1 !== 0 ? '' : '+');
                    }
                };
                updateCounter();
            });
        }
    }

    if (statsSection) {
        window.addEventListener('scroll', startCounter);
    }
    // Comparison Slider
    const slider = document.querySelector(".slider");
    const beforeWrapper = document.querySelector(".img-before-wrapper");
    const sliderButton = document.querySelector(".slider-button");
    const container = document.querySelector('.comparison-image-container');
    const beforeImg = document.querySelector('.img-before');

    function updateGalleryWidth() {
        if (container && beforeImg) {
            beforeImg.style.width = `${container.offsetWidth}px`;
        }
    }

    if (slider) {
        slider.addEventListener("input", (e) => {
            const val = e.target.value;
            beforeWrapper.style.width = `${val}%`;
            sliderButton.style.left = `${val}%`;
        });
    }

    window.addEventListener('resize', updateGalleryWidth);
    updateGalleryWidth(); // Initial call

    console.log("Dental Mental - Advanced Modules Loaded");
});
