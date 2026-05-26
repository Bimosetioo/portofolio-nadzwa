document.addEventListener('DOMContentLoaded', () => {
    // ==========================================
    // 1. SCROLL REVEAL ANIMATION (Intersection Observer)
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');
    
    // Add staggered delay to child element groups where relevant
    const staggeredContainers = [
        '.interest-cards-container',
        '.stats-grid',
        '.skills-list',
        '.contact-info'
    ];

    staggeredContainers.forEach(containerSelector => {
        const container = document.querySelector(containerSelector);
        if (container) {
            const children = container.children;
            Array.from(children).forEach((child, index) => {
                child.classList.add('reveal');
                child.style.transitionDelay = `${index * 0.1}s`;
            });
        }
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Once it is revealed, no need to observe it again
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    // Re-select all reveal items (including newly updated staggered kids)
    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // Skill Bar filling animation on intersection
    const skillCategories = document.querySelectorAll('.skills-category');
    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Find all skill bars within this category and animate them
                const bars = entry.target.querySelectorAll('.skill-bar-fill');
                bars.forEach(bar => {
                    // Small delay to make it look sequential with the reveal
                    setTimeout(() => {
                        bar.classList.add('animated');
                    }, 200);
                });
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    skillCategories.forEach(category => {
        skillObserver.observe(category);
    });

    // ==========================================
    // 2. THEME SWITCHER (Dark / Light Mode)
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const iconDark = document.querySelector('.theme-icon-dark');
    const iconLight = document.querySelector('.theme-icon-light');
    
    // Get saved theme from localStorage, default is light for elegant feminine feel
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // Initial theme setup
    if (currentTheme === 'dark') {
        document.body.classList.remove('light-theme');
        document.body.classList.add('dark-theme');
        iconDark.style.display = 'block';
        iconLight.style.display = 'none';
    } else {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
        iconDark.style.display = 'none';
        iconLight.style.display = 'block';
    }

    themeToggleBtn.addEventListener('click', () => {
        if (document.body.classList.contains('dark-theme')) {
            // Switch to Light
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            iconDark.style.display = 'none';
            iconLight.style.display = 'block';
            localStorage.setItem('theme', 'light');
        } else {
            // Switch to Dark
            document.body.classList.remove('light-theme');
            document.body.classList.add('dark-theme');
            iconDark.style.display = 'block';
            iconLight.style.display = 'none';
            localStorage.setItem('theme', 'dark');
        }
    });

    // ==========================================
    // 3. MOBILE MENU NAVIGATION
    // ==========================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileToggle.addEventListener('click', () => {
        navbar.classList.toggle('mobile-active');
        const icon = mobileToggle.querySelector('i');
        if (navbar.classList.contains('mobile-active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars-staggered';
        }
    });

    // Close menu when links are clicked on mobile
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('mobile-active');
            mobileToggle.querySelector('i').className = 'fa-solid fa-bars-staggered';
        });
    });

    // ==========================================
    // 4. INTERACTIVE TAB SYSTEM (Experience Section)
    // ==========================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetId = button.getAttribute('data-target');
            
            // Deactivate all buttons
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Activate current button
            button.classList.add('active');

            // Fade out current active panes and switch
            tabPanes.forEach(pane => {
                if (pane.classList.contains('active')) {
                    pane.style.opacity = '0';
                    pane.style.transform = 'translateY(15px)';
                    setTimeout(() => {
                        pane.classList.remove('active');
                        
                        // Activate the target pane
                        const targetPane = document.getElementById(targetId);
                        targetPane.classList.add('active');
                        // Small timeout to allow display property to register before transition
                        setTimeout(() => {
                            targetPane.style.opacity = '1';
                            targetPane.style.transform = 'translateY(0)';
                        }, 50);
                    }, 300);
                }
            });
        });
    });

    // ==========================================
    // 5. ACTIVE NAV-LINK HIGHLIGHT ON SCROLL
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let scrollY = window.pageYOffset;
        
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 120; // Offset for sticky navbar
            const sectionId = current.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                document.querySelector(`.navbar a[href*=${sectionId}]`)?.classList.add('active');
            } else {
                document.querySelector(`.navbar a[href*=${sectionId}]`)?.classList.remove('active');
            }
        });
    });

    // ==========================================
    // 6. CONTACT FORM HANDLING (Mockup WhatsApp/Mail Link Integration)
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status-message');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Grab inputs
        const nameVal = document.getElementById('name').value.trim();
        const emailVal = document.getElementById('email').value.trim();
        const subjectVal = document.getElementById('subject').value.trim();
        const messageVal = document.getElementById('message').value.trim();

        if (!nameVal || !emailVal || !subjectVal || !messageVal) {
            showStatus('Harap isi semua kolom formulir!', 'error');
            return;
        }

        // Simulate sending process
        const submitBtn = contactForm.querySelector('.btn-submit');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Mengirim...';

        setTimeout(() => {
            // Build Whatsapp text structure as alternative
            const waNumber = '6285892743283';
            const waText = `Halo Kak Nadzwa, saya ${nameVal} (${emailVal}).\n\nSubjek: ${subjectVal}\n\nPesan: ${messageVal}`;
            const encodedText = encodeURIComponent(waText);
            const waUrl = `https://wa.me/${waNumber}?text=${encodedText}`;

            // Success feedback
            showStatus('Pesan berhasil terkirim! Mengarahkan ke WhatsApp untuk mengirim pesan...', 'success');
            
            // Clear form
            contactForm.reset();
            
            // Re-enable button
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;

            // Open WhatsApp in a new tab after 2 seconds
            setTimeout(() => {
                window.open(waUrl, '_blank');
            }, 1800);
        }, 1500);
    });

    function showStatus(msg, type) {
        formStatus.textContent = msg;
        formStatus.className = `form-status ${type}`;
        formStatus.style.display = 'block';

        // Auto hide error after 5s (keep success message)
        if (type === 'error') {
            setTimeout(() => {
                formStatus.style.opacity = '0';
                setTimeout(() => {
                    formStatus.style.display = 'none';
                    formStatus.style.opacity = '1';
                }, 400);
            }, 5000);
        }
    }
});
