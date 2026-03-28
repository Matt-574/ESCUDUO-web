document.addEventListener('DOMContentLoaded', () => {

    // --- NAVBAR SCROLL EFFECT ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- MOBILE MENU TOGGLE ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu on click link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileMenuBtn.querySelector('i').classList.remove('fa-xmark');
            mobileMenuBtn.querySelector('i').classList.add('fa-bars');
        });
    });


    // --- EL METODO LEVELS ---
    // Simple hover effect or click effect on mobile
    const levelCards = document.querySelectorAll('.level-card');
    levelCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            levelCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
        });
    });


    // --- TABS PROGRAMAS SOCIALES ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabPanes.forEach(p => {
                p.style.display = 'none';
                p.classList.remove('active');
            });

            // Add active to clicked
            btn.classList.add('active');
            const targetId = btn.getAttribute('data-target');
            const targetPane = document.getElementById(targetId);
            targetPane.style.display = 'block';
            
            // Force reflow to restart animation
            void targetPane.offsetWidth;
            targetPane.classList.add('active');
        });
    });


    // --- CAROUSEL CERTIFICATIONS ---
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(track.children);
    const nextBtn = document.getElementById('next-btn');
    const prevBtn = document.getElementById('prev-btn');
    
    let currentIndex = 0;
    
    function getSlidesVisible() {
        return window.innerWidth <= 768 ? 1 : 2;
    }

    function updateCarousel() {
        const slideWidth = slides[0].getBoundingClientRect().width;
        // The gap is usually 1rem (16px approx), but we can just use percentage offsets since we use flex gap.
        // A safer way: measure gap or offsetLeft of next slide
        if (slides.length > 1) {
            const gap = slides[1].offsetLeft - (slides[0].offsetLeft + slideWidth);
            const moveAmount = slideWidth + gap;
            track.style.transform = `translateX(-${currentIndex * moveAmount}px)`;
        }
    }

    nextBtn.addEventListener('click', () => {
        const maxIndex = slides.length - getSlidesVisible();
        if (currentIndex < maxIndex) {
            currentIndex++;
        } else {
            currentIndex = 0; // Loop back
        }
        updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
        const maxIndex = slides.length - getSlidesVisible();
        if (currentIndex > 0) {
            currentIndex--;
        } else {
            currentIndex = maxIndex; // Loop to end
        }
        updateCarousel();
    });

    window.addEventListener('resize', updateCarousel);


    // --- CONTACT FORMS TABS ---
    const contactTabs = document.querySelectorAll('.contact-tab-btn');
    const contactForms = document.querySelectorAll('.contact-form-container');

    contactTabs.forEach(btn => {
        btn.addEventListener('click', () => {
            contactTabs.forEach(b => b.classList.remove('active'));
            contactForms.forEach(f => {
                f.style.display = 'none';
                f.classList.remove('active');
            });

            btn.classList.add('active');
            const formId = `form-${btn.getAttribute('data-form')}`;
            const targetForm = document.getElementById(formId);
            
            targetForm.style.display = 'block';
            void targetForm.offsetWidth;
            targetForm.classList.add('active');
        });
    });

    // Form Submits Prevents Default (Demo)
    document.querySelectorAll('.custom-form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('¡Formulario enviado correctamente! (Demo)');
            form.reset();
        });
    });
});
