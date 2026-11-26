// 1. Animasi Scroll (Intersection Observer)
const observerOptions = {
    threshold: 0.15
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

const setupReveal = () => {
    const reveals = document.querySelectorAll('.reveal, .reveal-left');
    reveals.forEach(el => observer.observe(el));
};

// 2. Toggle Mobile Menu (Hamburger)
const setupMobileMenu = () => {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
};

// 3. FAQ Accordion (HOVER KURSOR LANGSUNG BUKA)
const setupFAQ = () => {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        // Fungsi pembantu untuk membuka kartu
        const openAccordion = () => {
            // Tutup semua kartu yang sedang terbuka
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                    const otherIcon = otherItem.querySelector('.faq-icon i');
                    if (otherIcon) {
                        otherIcon.className = 'fa-solid fa-plus';
                    }
                }
            });

            // Buka kartu yang ditunjuk kursor
            item.classList.add('active');
            const currentIcon = item.querySelector('.faq-icon i');
            if (currentIcon) {
                currentIcon.className = 'fa-solid fa-minus';
            }
        };

        // EVENT HOVER: Begitu kursor masuk ke area kartu FAQ, langsung buka
        item.addEventListener('mouseenter', openAccordion);

        // EVENT CLICK: Tetap disediakan untuk navigasi layar sentuh (HP)
        item.addEventListener('click', () => {
            openAccordion();
        });
    });
};

// Inisialisasi Seluruh Fungsi Saat DOM Siap
document.addEventListener('DOMContentLoaded', () => {
    setupReveal();
    setupMobileMenu();
    setupFAQ();
});


// Sticky Services Scroll Spy
const setupServicesScrollSpy = () => {
    const cards = document.querySelectorAll('.service-card');
    const navItems = document.querySelectorAll('.nav-item');

    if (!cards.length) return;

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetId = item.getAttribute('data-target');
            const targetCard = document.getElementById(targetId);
            if (targetCard) {
                targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    });

    window.addEventListener('scroll', () => {
        let current = '';
        cards.forEach(card => {
            const cardTop = card.offsetTop - 300;
            if (window.scrollY >= cardTop) {
                current = card.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-target') === current) {
                item.classList.add('active');
            }
        });
    });
};

document.addEventListener('DOMContentLoaded', () => {
    setupReveal();
    setupMobileMenu();
    setupFAQ();
    setupServicesScrollSpy(); // Panggil di sini
});


// Function Hover & Click Switcher Visi, Misi & Fasilitas
const setupVMTabs = () => {
    const buttons = document.querySelectorAll('.vm-btn');
    const contents = document.querySelectorAll('.vm-content-item');

    if (!buttons.length) return;

    const switchTab = (targetTab) => {
        buttons.forEach(btn => {
            if (btn.getAttribute('data-tab') === targetTab) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        contents.forEach(content => {
            if (content.id === `content-${targetTab}`) {
                content.classList.add('active');
            } else {
                content.classList.remove('active');
            }
        });
    };

    buttons.forEach(btn => {
        const tabName = btn.getAttribute('data-tab');

        // Hover Kursor (PC/Laptop)
        btn.addEventListener('mouseenter', () => switchTab(tabName));
        
        // Tap / Click (HP)
        btn.addEventListener('click', () => switchTab(tabName));
    });
};

document.addEventListener('DOMContentLoaded', () => {
    setupReveal();
    setupMobileMenu();
    setupFAQ();
    setupVMTabs();
});


// Function Services Vertical Accordion (Hover & Click)
const setupServicesAccordion = () => {
    const srvItems = document.querySelectorAll('.srv-acc-item');

    if (!srvItems.length) return;

    const activateItem = (targetItem) => {
        srvItems.forEach(item => item.classList.remove('active'));
        targetItem.classList.add('active');
    };

    srvItems.forEach(item => {
        // Hover kursor di PC
        item.addEventListener('mouseenter', () => activateItem(item));
        
        // Tap/Click di HP
        item.addEventListener('click', () => activateItem(item));
    });
};

document.addEventListener('DOMContentLoaded', () => {
    setupReveal();
    setupMobileMenu();
    setupFAQ();
    setupServicesAccordion(); // <--- Tambahkan ini
});