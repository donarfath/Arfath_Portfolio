/**
 * Personal Portfolio - Main JavaScript File
 * Author: Arfath E
 * Description: Handles mobile navigation drawer toggle and active section scroll spy features.
 */

document.addEventListener('DOMContentLoaded', () => {
    
    /* ==========================================
       1. MOBILE NAVIGATION TOGGLE
    ========================================== */
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-link');

    // Toggle navigation drawer on mobile view
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Switch hamburger icon between bars and close (X)
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });

    // Automatically close the mobile menu when a nav link is selected
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        });
    });

    /* ==========================================
       2. ACTIVE NAVIGATION ON SCROLL (SCROLL SPY)
    ========================================== */
    const sections = document.querySelectorAll('section');
    
    function highlightActiveSection() {
        let scrollPosition = window.scrollY + 200;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navItems.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightActiveSection);

});