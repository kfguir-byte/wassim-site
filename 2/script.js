document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-up');
    fadeElements.forEach(el => observer.observe(el));

    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
});

function toggleReadMore(btn) {
    const extraContent = btn.previousElementSibling;
    if (extraContent.classList.contains('expanded')) {
        extraContent.classList.remove('expanded');
        btn.classList.remove('expanded');
        btn.childNodes[0].nodeValue = 'READ MORE';
    } else {
        extraContent.classList.add('expanded');
        btn.classList.add('expanded');
        btn.childNodes[0].nodeValue = 'READ LESS';
    }
}
